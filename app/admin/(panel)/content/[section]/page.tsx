import { notFound } from "next/navigation";
import SectionEditor from "@/components/admin/SectionEditor";
import { adminSections } from "@/lib/adminSections";
import { getSiteContent } from "@/lib/siteContent";

type Props = { params: Promise<{ section: string }> };

export default async function ContentSectionPage({ params }: Props) {
  const { section: sectionId } = await params;
  const section = adminSections.find((item) => item.id === sectionId);
  if (!section) notFound();

  const content = await getSiteContent();
  const values = Object.fromEntries(section.keys.map((key) => [key, content[key]]));

  return (
    <div className="admin-page">
      <SectionEditor
        description={section.description}
        initialValues={values}
        key={section.id}
        label={section.label}
        sectionId={section.id}
        viewPath={section.viewPath}
      />
    </div>
  );
}
