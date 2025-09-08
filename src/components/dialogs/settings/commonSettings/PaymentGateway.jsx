"use client";
import { useState } from "react";
import { Switch, Card, CardContent, TextField, Button } from "@mui/material";
import { Grid } from "@mui/system";

export default function PaymentSettings() {
  const [paypalEnabled, setPaypalEnabled] = useState(true);
  const [stripeEnabled, setStripeEnabled] = useState(true);
  const [razorEnabled, setRazorEnabled] = useState(false);
  const [cashfreeEnabled, setCashfreeEnabled] = useState(false);

  return (
    <div className="p-6">
      <Grid container spacing={3}>
        {/* Razorpay */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className="shadow rounded-2xl">
            <CardContent className="p-5">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-white p-2 rounded-lg shadow-sm border">
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Razorpay_logo.svg/1200px-Razorpay_logo.svg.png?20171127075036"
                      alt="Razorpay"
                      className="w-14 h-10 object-contain"
                    />
                  </div>
                  <h2 className="font-semibold text-lg">Razorpay</h2>
                </div>
                <Switch
                  checked={razorEnabled}
                  onChange={() => setRazorEnabled(!razorEnabled)}
                  color="primary"
                />
              </div>

              <div className="space-y-3">
                <TextField fullWidth label="RAZOR KEY" variant="outlined" />
                <TextField fullWidth label="RAZOR SECRET" variant="outlined" />

                <Button variant="contained" color="primary">
                  Save
                </Button>
              </div>
            </CardContent>
          </Card>
        </Grid>

        {/* Stripe */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className="shadow rounded-2xl">
            <CardContent className="p-5">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-white p-2 rounded-lg shadow-sm border">
                    <img
                      src="https://easydigitaldownloads.com/wp-content/uploads/edd/2019/03/stripe-product-image.png"
                      alt="Stripe"
                      className="w-14 h-10 object-contain"
                    />
                  </div>
                  <h2 className="font-semibold text-lg">Stripe</h2>
                </div>
                <Switch
                  checked={stripeEnabled}
                  onChange={() => setStripeEnabled(!stripeEnabled)}
                  color="primary"
                />
              </div>

              <div className="space-y-3">
                <TextField fullWidth label="Stripe Key" variant="outlined" />
                <TextField fullWidth label="Stripe Secret" variant="outlined" />

                <Button variant="contained" color="primary">
                  Save
                </Button>
              </div>
            </CardContent>
          </Card>
        </Grid>

        {/* Paypal */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className="shadow rounded-2xl">
            <CardContent className="p-5">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-white p-2 rounded-lg shadow-sm border">
                    <img
                      src="https://imagedelivery.net/6Fk5TIReezmxFLHacB1A6g/07cca6d5-772f-470e-066c-9f2340c96800/public"
                      alt="Paypal"
                      className="w-14 h-10 object-contain"
                    />
                  </div>
                  <h2 className="font-semibold text-lg">Paypal</h2>
                </div>
                <Switch
                  checked={paypalEnabled}
                  onChange={() => setPaypalEnabled(!paypalEnabled)}
                  color="primary"
                />
              </div>

              <div className="space-y-3">
                <TextField
                  fullWidth
                  label="Paypal Client Id"
                  variant="outlined"
                />
                <TextField
                  fullWidth
                  label="Paypal Client Secret"
                  variant="outlined"
                />

                <div className="flex items-center gap-2">
                  <Switch color="primary" defaultChecked />
                  <span className="text-sm font-medium">Paypal Sandbox Mode</span>
                </div>

                <Button variant="contained" color="primary">
                  Save
                </Button>
              </div>
            </CardContent>
          </Card>
        </Grid>

        {/* Cashfree */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className="shadow rounded-2xl">
            <CardContent className="p-5">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-white p-2 rounded-lg shadow-sm border">
                    <img
                      src="https://images.seeklogo.com/logo-png/47/1/cashfree-payments-logo-png_seeklogo-479373.png"
                      alt="Cashfree"
                      className="w-14 h-10 object-contain"
                    />
                  </div>
                  <h2 className="font-semibold text-lg">Cashfree</h2>
                </div>
                <Switch
                  checked={cashfreeEnabled}
                  onChange={() => setCashfreeEnabled(!cashfreeEnabled)}
                  color="primary"
                />
              </div>

              <div className="space-y-3">
                <TextField fullWidth label="Cashfree App ID" variant="outlined" />
                <TextField
                  fullWidth
                  label="Cashfree Secret Key"
                  variant="outlined"
                />

                <div className="flex items-center gap-2">
                  <Switch color="primary" />
                  <span className="text-sm font-medium">Sandbox Mode</span>
                </div>

                <Button variant="contained" color="primary">
                  Save
                </Button>
              </div>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </div>
  );
}
