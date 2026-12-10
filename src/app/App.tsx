import { IdleTimeoutDialog, useAuth } from "@/features/auth";
import { LoginPage } from "@/pages/login";
import { AppLayout, PageContainer } from "@/shared/components/layout";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import type { PageMeta } from "@/shared/types";
import { AppProviders } from "./AppProviders";

const demoPageMeta: PageMeta = {
  title: "Sale invoice",
  description: "demo page",
  breadcrumb: [
    { label: "Home", to: "/dashboard" },
    { label: "Airlines" },
    { label: "Passenger Billing" },
    { label: "Sale invoice" },
  ],
};

const demoFields = [
  "Invoice number",
  "Date",
  "Debtor classification",
  "Debtor",
  "Booked by",
  "Cost centre",
];

function DemoPage() {
  return (
    <PageContainer pageMeta={demoPageMeta}>
      <Card>
        <CardHeader>
          <CardTitle>Invoice details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="form-grid">
            {demoFields.map((field, index) => (
              <div key={field} className="flex flex-col gap-1.5">
                <Label htmlFor={`demo-field-${index}`}>{field}</Label>
                <Input id={`demo-field-${index}`} placeholder={field} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <div className="action-bar">
        <Button>Submit</Button>
        <Button variant="outline">Cancel</Button>
        <Button variant="outline">Print</Button>
      </div>
    </PageContainer>
  );
}

function AppContent() {
  const { isAuthenticated, user, financialYear, location, signOut } = useAuth();

  if (!isAuthenticated || !user) return <LoginPage />;

  return (
    <>
      <AppLayout
        session={{ userName: user.displayName, financialYear, location }}
        onSignOut={() => void signOut("manual")}
      >
        <DemoPage />
      </AppLayout>
      <IdleTimeoutDialog />
    </>
  );
}

function App() {
  return (
    <AppProviders>
      <AppContent />
    </AppProviders>
  );
}

export default App;
