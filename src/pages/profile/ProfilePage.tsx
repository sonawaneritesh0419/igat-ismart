import { PageContainer } from "@/shared/components/layout";
import { ROUTE_PATHS } from "@/shared/constants";


// Profile page: Actual content will be added later. For now, only PageContainer is displayed.
export default function ProfilePage() {
  return (
    <PageContainer
      pageMeta={{
        title: "Profile",
        description: "Profile details will be added later.",
        breadcrumb: [{ label: "Home", to: ROUTE_PATHS.dashboard }, { label: "Profile" }],
      }}
    >
      {null}
    </PageContainer>
  );
}
