import { ENDPOINTS } from "@/shared/api";
import { AppLayout, PageContainer } from "@/shared/components/layout";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Toaster } from "@/shared/components/ui/sonner";
import { useApi } from "@/shared/hooks";
import type { LoginResponse, LookupOption, PageMeta } from "@/shared/types";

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
 
function ApiCheckCard() {
  const api = useApi();
  const airlines = api.stateOf<LookupOption[]>("airlines");
  const login = api.stateOf<LoginResponse>("login");

  return (
    <Card>
      <CardHeader>
        <CardTitle>API check (mock mode)</CardTitle>
        <CardDescription>Phase 3 test: useApi, apiClient aani mockAdapter</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 text-sm">
        <div className="action-bar">
          <Button
            variant="outline"
            disabled={airlines.loading}
            onClick={() => api.get("airlines", { url: ENDPOINTS.airlines })}
          >
            {airlines.loading ? "Loading…" : "Load airlines"}
          </Button>
          <Button
            variant="outline"
            disabled={login.loading}
            onClick={() =>
              api.post("login", {
                url: ENDPOINTS.authLogin,
                body: { userName: "admin", password: "demo123", financialYear: "2026-27" },
              })
            }
          >
            {login.loading ? "Signing in…" : "Test login (admin)"}
          </Button>
          <Button variant="outline" onClick={() => api.get("error", { url: "/__mock__/error/500" })}>
            Test server error (500)
          </Button>
        </div>

        {airlines.data && (
          <p>
            <strong>Airlines:</strong> {airlines.data.map((item) => item.name).join(", ")}
          </p>
        )}
        {login.data && (
          <p>
            <strong>Login OK:</strong> {login.data.user.displayName} ({login.data.user.permissions.length}{" "}
            permissions)
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function App() {
  return (
    <>
      <AppLayout>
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

          <ApiCheckCard />

          <div className="action-bar">
            <Button>Submit</Button>
            <Button variant="outline">Cancel</Button>
            <Button variant="outline">Print</Button>
          </div>
        </PageContainer>
      </AppLayout>
      
      <Toaster theme="light" richColors position="top-right" />
    </>
  );
}

export default App;
