"use client";

/* eslint-disable @next/next/no-img-element */
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { saveSection, uploadMedia } from "@/app/admin/actions";
import { Icon } from "@/components/Icon";
import {
  collectionTemplates,
  fieldHints,
  imageFields,
  labelFor,
  longTextFields,
  selectFields,
  slugify,
} from "@/lib/contentSchema";

type PathPart = string | number;
type Json = Record<string, unknown>;
type Change = (path: PathPart[], value: unknown) => void;

function setAtPath<T>(source: T, path: PathPart[], value: unknown): T {
  if (path.length === 0) return value as T;
  const [head, ...rest] = path;
  if (Array.isArray(source)) {
    const copy = [...source];
    copy[head as number] = setAtPath(copy[head as number], rest, value);
    return copy as T;
  }
  const copy = { ...(source as Json) };
  copy[head as string] = setAtPath(copy[head as string], rest, value);
  return copy as T;
}

function isPlainObject(value: unknown): value is Json {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function itemTitle(item: unknown, fallback: string) {
  if (!isPlainObject(item)) return fallback;
  for (const key of ["title", "name", "question", "group", "label", "stat", "value"]) {
    if (typeof item[key] === "string" && item[key]) return item[key] as string;
  }
  return fallback;
}

function singular(label: string) {
  if (label.endsWith("ies")) return `${label.slice(0, -3)}y`;
  if (label.endsWith("s")) return label.slice(0, -1);
  return label;
}

function emptyLike(value: unknown): unknown {
  if (Array.isArray(value)) return [];
  if (isPlainObject(value)) return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, emptyLike(v)]));
  if (typeof value === "boolean") return false;
  return "";
}

// ---------- Field components ----------

function ImageField({ value, onChange, label }: { value: string; onChange: (value: string) => void; label: string }) {
  const [status, setStatus] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function upload(file: File) {
    setStatus("Uploading…");
    const data = new FormData();
    data.append("file", file);
    const result = await uploadMedia(data);
    if (result.error || !result.url) {
      setStatus(result.error ?? "Upload failed.");
      return;
    }
    onChange(result.url);
    setStatus("Uploaded. Remember to save.");
  }

  return (
    <div className="ed-field ed-wide">
      <span className="ed-label">{label}</span>
      <div className="ed-image">
        <div className="ed-image-preview">
          {value ? <img alt="" src={value} /> : <Icon name="upload" size={22} />}
        </div>
        <div className="ed-image-controls">
          <input
            className="admin-input"
            onChange={(event) => onChange(event.target.value)}
            placeholder="Paste an image URL or upload a file"
            value={value}
          />
          <div className="ed-inline-buttons">
            <button className="admin-btn admin-btn-outline admin-btn-sm" onClick={() => inputRef.current?.click()} type="button">
              <Icon name="upload" size={15} /> Upload image
            </button>
            {value ? (
              <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => onChange("")} type="button">
                Remove
              </button>
            ) : null}
            {status ? <small className="ed-status">{status}</small> : null}
          </div>
          <input
            accept="image/jpeg,image/png,image/webp,image/gif"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void upload(file);
              event.target.value = "";
            }}
            ref={inputRef}
            type="file"
          />
        </div>
      </div>
    </div>
  );
}

function StringListField({
  value,
  label,
  onChange,
  long,
}: {
  value: string[];
  label: string;
  onChange: (value: string[]) => void;
  long: boolean;
}) {
  const update = (index: number, text: string) => onChange(value.map((item, i) => (i === index ? text : item)));
  const move = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= value.length) return;
    const copy = [...value];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange(copy);
  };

  return (
    <div className="ed-field ed-wide">
      <span className="ed-label">{label}</span>
      <div className="ed-list">
        {value.map((item, index) => (
          <div className="ed-list-row" key={index}>
            {long ? (
              <textarea
                aria-label={`${label} ${index + 1}`}
                className="admin-input"
                onChange={(event) => update(index, event.target.value)}
                rows={3}
                value={item}
              />
            ) : (
              <input
                aria-label={`${label} ${index + 1}`}
                className="admin-input"
                onChange={(event) => update(index, event.target.value)}
                value={item}
              />
            )}
            <div className="ed-row-tools">
              <button aria-label="Move up" disabled={index === 0} onClick={() => move(index, -1)} type="button">
                <Icon name="up" size={15} />
              </button>
              <button aria-label="Move down" disabled={index === value.length - 1} onClick={() => move(index, 1)} type="button">
                <Icon name="down" size={15} />
              </button>
              <button
                aria-label={`Remove ${label} ${index + 1}`}
                className="is-danger"
                onClick={() => onChange(value.filter((_, i) => i !== index))}
                type="button"
              >
                <Icon name="trash" size={15} />
              </button>
            </div>
          </div>
        ))}
        <button className="admin-btn admin-btn-ghost admin-btn-sm ed-add-line" onClick={() => onChange([...value, ""])} type="button">
          <Icon name="plus" size={15} /> Add {singular(label).toLowerCase()}
        </button>
      </div>
    </div>
  );
}

function CollectionField({
  value,
  path,
  label,
  onChange,
  depth,
}: {
  value: unknown[];
  path: PathPart[];
  label: string;
  onChange: Change;
  depth: number;
}) {
  const key = String(path[path.length - 1]);
  const [openIndex, setOpenIndex] = useState<number | null>(value.length <= 4 && depth > 0 ? -1 : null);
  const itemLabel = singular(label);

  function add() {
    const template = collectionTemplates[key] ?? (value[0] ? emptyLike(value[0]) : {});
    onChange(path, [...value, structuredClone(template)]);
    setOpenIndex(value.length);
  }

  function move(index: number, delta: number) {
    const target = index + delta;
    if (target < 0 || target >= value.length) return;
    const copy = [...value];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange(path, copy);
    if (openIndex === index) setOpenIndex(target);
  }

  function duplicate(index: number) {
    const copy = structuredClone(value[index]) as Json;
    if (isPlainObject(copy) && typeof copy.slug === "string" && copy.slug) copy.slug = `${copy.slug}-copy`;
    if (isPlainObject(copy) && typeof copy.title === "string") copy.title = `${copy.title} (copy)`;
    else if (isPlainObject(copy) && typeof copy.name === "string") copy.name = `${copy.name} (copy)`;
    const next = [...value];
    next.splice(index + 1, 0, copy);
    onChange(path, next);
    setOpenIndex(index + 1);
  }

  function remove(index: number) {
    const title = itemTitle(value[index], `${itemLabel} ${index + 1}`);
    if (!window.confirm(`Remove “${title}”? You can still undo this by leaving without saving.`)) return;
    onChange(path, value.filter((_, i) => i !== index));
    setOpenIndex(null);
  }

  return (
    <div className={`ed-collection${depth > 0 ? " ed-wide ed-nested" : ""}`}>
      {depth > 0 ? <span className="ed-label">{label}</span> : null}
      {value.length === 0 ? <p className="admin-empty">Nothing here yet.</p> : null}
      <ol className="ed-items">
        {value.map((item, index) => {
          const isOpen = openIndex === index || openIndex === -1;
          const hidden = isPlainObject(item) && item.published === false;
          return (
            <li className={`ed-item${isOpen ? " is-open" : ""}`} key={index}>
              <div className="ed-item-head">
                <button
                  aria-expanded={isOpen}
                  className="ed-item-toggle"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  type="button"
                >
                  <span className="ed-item-index">{index + 1}</span>
                  <span className="ed-item-title">{itemTitle(item, `New ${itemLabel.toLowerCase()}`)}</span>
                  {hidden ? <span className="status-pill status-lost">Draft</span> : null}
                  <Icon className="ed-item-chevron" name="chevron" size={18} />
                </button>
                <div className="ed-row-tools">
                  <button aria-label="Move up" disabled={index === 0} onClick={() => move(index, -1)} type="button">
                    <Icon name="up" size={15} />
                  </button>
                  <button aria-label="Move down" disabled={index === value.length - 1} onClick={() => move(index, 1)} type="button">
                    <Icon name="down" size={15} />
                  </button>
                  <button aria-label="Duplicate" onClick={() => duplicate(index)} type="button">
                    <Icon name="copy" size={15} />
                  </button>
                  <button aria-label="Remove" className="is-danger" onClick={() => remove(index)} type="button">
                    <Icon name="trash" size={15} />
                  </button>
                </div>
              </div>
              {isOpen ? (
                <div className="ed-item-body">
                  <FieldGroup depth={depth + 1} onChange={onChange} path={[...path, index]} value={item} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
      <button className="admin-btn admin-btn-outline ed-add" onClick={add} type="button">
        <Icon name="plus" size={16} /> Add {itemLabel.toLowerCase()}
      </button>
    </div>
  );
}

function FieldGroup({
  value,
  path,
  onChange,
  depth,
}: {
  value: unknown;
  path: PathPart[];
  onChange: Change;
  depth: number;
}) {
  if (!isPlainObject(value)) return null;
  const titleSource = typeof value.title === "string" ? value.title : typeof value.name === "string" ? value.name : "";

  return (
    <div className="ed-grid">
      {Object.entries(value).map(([key, fieldValue]) => (
        <Field
          depth={depth}
          key={key}
          onChange={onChange}
          path={[...path, key]}
          slugSource={key === "slug" ? titleSource : undefined}
          value={fieldValue}
        />
      ))}
    </div>
  );
}

function Field({
  value,
  path,
  onChange,
  depth,
  slugSource,
}: {
  value: unknown;
  path: PathPart[];
  onChange: Change;
  depth: number;
  slugSource?: string;
}) {
  const key = String(path[path.length - 1]);
  const label = labelFor(key);
  const hint = fieldHints[key];
  const set = (next: unknown) => onChange(path, next);

  if (Array.isArray(value)) {
    const stringList = value.every((item) => typeof item === "string") && !collectionTemplates[key];
    if (stringList) {
      return <StringListField label={label} long={longTextFields.has(key)} onChange={set} value={value as string[]} />;
    }
    return <CollectionField depth={depth} label={label} onChange={onChange} path={path} value={value} />;
  }

  if (isPlainObject(value)) {
    return (
      <fieldset className="ed-fieldset ed-wide">
        <legend>{label}</legend>
        <FieldGroup depth={depth + 1} onChange={onChange} path={path} value={value} />
      </fieldset>
    );
  }

  if (typeof value === "boolean") {
    return (
      <label className="ed-toggle ed-wide">
        <input checked={value} onChange={(event) => set(event.target.checked)} type="checkbox" />
        <span className="ed-switch" aria-hidden="true" />
        <span>{label}</span>
      </label>
    );
  }

  if (typeof value !== "string") return null;

  if (imageFields.has(key)) {
    return <ImageField label={label} onChange={set} value={value} />;
  }

  const options = selectFields[key];
  const isLong = longTextFields.has(key) || key === "body" || value.length > 120;

  let control: ReactNode;
  if (options) {
    control = (
      <select className="admin-input" onChange={(event) => set(event.target.value)} value={value}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  } else if (isLong) {
    control = (
      <textarea
        className={`admin-input${key === "body" ? " ed-body" : ""}`}
        onChange={(event) => set(event.target.value)}
        rows={key === "body" ? 16 : 3}
        value={value}
      />
    );
  } else {
    control = (
      <input
        className="admin-input"
        onChange={(event) => set(key === "slug" ? slugify(event.target.value) : event.target.value)}
        type={key === "date" ? "date" : key === "email" ? "email" : "text"}
        value={value}
      />
    );
  }

  return (
    <label className={`ed-field${isLong ? " ed-wide" : ""}`}>
      <span className="ed-label">
        {label}
        {key === "slug" && slugSource && slugify(slugSource) !== value ? (
          <button className="ed-link-button" onClick={() => set(slugify(slugSource))} type="button">
            Generate from title
          </button>
        ) : null}
      </span>
      {key === "icon" ? (
        <span className="ed-icon-select">
          <span className="ed-icon-preview">
            <Icon name={value} size={20} />
          </span>
          {control}
        </span>
      ) : (
        control
      )}
      {hint ? <small className="ed-hint">{hint}</small> : null}
    </label>
  );
}

// ---------- Editor ----------

export default function SectionEditor({
  sectionId,
  label,
  description,
  viewPath,
  initialValues,
}: {
  sectionId: string;
  label: string;
  description: string;
  viewPath: string;
  initialValues: Json;
}) {
  const router = useRouter();
  const [values, setValues] = useState(initialValues);
  const [saved, setSaved] = useState(initialValues);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const dirty = values !== saved;

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function change(path: PathPart[], value: unknown) {
    setValues((current) => setAtPath(current, path, value));
    setMessage(null);
  }

  function validate(): string | null {
    for (const [key, value] of Object.entries(values)) {
      if (!Array.isArray(value)) continue;
      const slugs = value.map((item) => (isPlainObject(item) ? item.slug : undefined)).filter((slug) => slug !== undefined);
      if (slugs.length === 0) continue;
      if (slugs.some((slug) => !slug)) return `Every item in ${labelFor(key)} needs a URL slug.`;
      if (new Set(slugs).size !== slugs.length) return `Two items in ${labelFor(key)} have the same URL slug.`;
    }
    return null;
  }

  async function save() {
    const problem = validate();
    if (problem) {
      setMessage({ type: "error", text: problem });
      return;
    }
    setIsSaving(true);
    setMessage(null);
    try {
      const result = await saveSection(sectionId, values);
      if (result.error) {
        setMessage({ type: "error", text: result.error });
      } else {
        setSaved(values);
        setMessage({ type: "ok", text: "Saved and published to the website." });
        router.refresh();
      }
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : "Could not save changes." });
    } finally {
      setIsSaving(false);
    }
  }

  const keys = Object.keys(values);

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>{label}</h1>
          <p>{description}</p>
        </div>
        <a className="admin-btn admin-btn-outline" href={viewPath} rel="noreferrer" target="_blank">
          <Icon name="eye" size={17} /> Preview page
        </a>
      </div>

      {keys.map((key) => {
        const value = values[key];
        return (
          <section className="admin-card ed-section" key={key}>
            {keys.length > 1 || !Array.isArray(value) ? <h2 className="ed-section-title">{labelFor(key)}</h2> : null}
            {Array.isArray(value) ? (
              <CollectionField depth={0} label={labelFor(key)} onChange={change} path={[key]} value={value} />
            ) : (
              <FieldGroup depth={1} onChange={change} path={[key]} value={value} />
            )}
          </section>
        );
      })}

      <div className={`ed-savebar${dirty ? " is-dirty" : ""}`}>
        <span>
          {message ? (
            <span className={message.type === "ok" ? "ed-ok" : "ed-error"} role="status">
              {message.text}
            </span>
          ) : dirty ? (
            "You have unsaved changes."
          ) : (
            "All changes saved."
          )}
        </span>
        <div className="ed-inline-buttons">
          {dirty ? (
            <button
              className="admin-btn admin-btn-ghost"
              onClick={() => {
                setValues(saved);
                setMessage(null);
              }}
              type="button"
            >
              Discard
            </button>
          ) : null}
          <button className="admin-btn admin-btn-primary" disabled={!dirty || isSaving} onClick={save} type="button">
            {isSaving ? "Saving…" : "Save & publish"}
          </button>
        </div>
      </div>
    </>
  );
}
