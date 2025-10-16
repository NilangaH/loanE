import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Settings</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Shop Settings</CardTitle>
          <CardDescription>
            Configure your shop details here. These settings will be used in communications.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="shopName">Shop Name</Label>
            <Input id="shopName" placeholder="e.g., Main Street General Store" defaultValue="LoanEasy Demo Shop" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="shopContact">Shop Contact (Optional)</Label>
            <Input id="shopContact" placeholder="e.g., Your contact number or email" />
          </div>
        </CardContent>
        <CardFooter className="border-t px-6 py-4">
            <Button>Save Settings</Button>
        </CardFooter>
      </Card>

    </div>
  );
}
