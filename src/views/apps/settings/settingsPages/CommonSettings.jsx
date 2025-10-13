"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  Divider,
  Typography,
} from "@mui/material";
import {
  Settings,
  Mail,
  Language,
  Cached,
  Build,
  Image,
  Brush,
  TableChart,
  Map,
  Email,
  Payment,
  Message,
} from "@mui/icons-material";
import { Grid } from "@mui/system";
import DialogCloseButton from "@/components/dialogs/DialogCloseButton";
import SmsSettings from "@/components/dialogs/settings/commonSettings/SMS_Activation";
import PaymentSettings from "@/components/dialogs/settings/commonSettings/PaymentGateway";
import SystemSupport from "@/components/dialogs/settings/commonSettings/SystemSupport";
// import TotalLate from "../../attendance/master/WarningReport";


const settingsItems = [
  {
    id: 1,
    title: "SMS Activation",
    description: "Enable and manage SMS activation settings for your account",
    icon: <Message className="text-gray-600" />,
  },

  {
    id: 2,
    title: "Payment Gateway",
    description: "Manage and configure payment gateway settings",
    icon: <Payment className="text-gray-600" />,
  },

  {
    id: 3,
    title: "Customer System Support",
    description: "Get dedicated support to manage customer inquiries and resolve system-related issues efficiently.",
    icon: <Language className="text-gray-600" />,
  },
  {
    id: 4,
    title: "Cache",
    description: "Configure caching for optimized speed",
    icon: <Cached className="text-gray-600" />,
  },
  {
    id: 5,
    title: "Optimize",
    description: "Minify HTML output, inline CSS, remove comments...",
    icon: <Build className="text-gray-600" />,
  },
  {
    id: 6,
    title: "Email",
    description: "View and update your email settings",
    icon: <Email className="text-gray-600" />,
  },
  {
    id: 7,
    title: "Media",
    description: "View and update your media settings",
    icon: <Image className="text-gray-600" />,
  },
  {
    id: 8,
    title: "Admin appearance",
    description: "View and update logo, favicon, layout...",
    icon: <Brush className="text-gray-600" />,
  },
  {
    id: 9,
    title: "Datatables",
    description: "Settings for datatables",
    icon: <TableChart className="text-gray-600" />,
  },
  {
    id: 10,
    title: "Sitemap",
    description: "Manage sitemap configuration",
    icon: <Map className="text-gray-600" />,
  },
  {
    id: 10,
    title: "GOOGLE API SETTINGS",
    description: "Manage Google Api configuration",
    icon: <Map className="text-gray-600" />,
  },
];

export default function CommonSettings() {
  const [selectedSetting, setSelectedSetting] = useState(null);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);

  const handleOpen = (item) => {
    setSelectedSetting(item);
    setSettingsModalOpen(true);
  };

  const handleClose = () => {
    setSelectedSetting(null);
    setSettingsModalOpen(false);
  };

  return (
    <Card className="p-6">
      <Typography className="text-xl font-semibold text-black mb-6">
        Common Settings
      </Typography>
      <Divider />
      <Grid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-4">
        {settingsItems.map((item) => (
          <Grid
            key={item.id}
            className="cursor-pointer rounded-xl transition-transform duration-500 delay-100 ease-out hover:scale-[1.01] hover:shadow-lg hover:bg-gray-50"
            onClick={() => handleOpen(item)}
          >
            <CardContent className="flex items-start gap-3 p-4">
              <div className="p-3 bg-gray-100 rounded-lg text-gray-600 group-hover:text-blue-600 transition-colors duration-300">
                {item.icon}
              </div>
              <div>
                <Typography
                  variant="h6"
                  className="font-semibold text-base transition-colors duration-300"
                  sx={{ color: "primary.main" }}
                >
                  {item.title}
                </Typography>
                <Typography className="text-sm text-gray-500">
                  {item.description}
                </Typography>
              </div>
            </CardContent>
          </Grid>
        ))}
      </Grid>

      {/* Settings Modal */}
      <Dialog
        fullWidth
        open={settingsModalOpen}
        maxWidth="lg"
        scroll="body"
        onClose={handleClose}
        sx={{ "& .MuiDialog-paper": { overflow: "visible" } }}
      >
        <DialogCloseButton onClick={handleClose} disableRipple>
          <i className="tabler-x" />
        </DialogCloseButton>
        <DialogTitle className="text-center">
          {selectedSetting?.title}
        </DialogTitle>

        <CardContent>
          {selectedSetting?.id === 1 && <SmsSettings onClose={handleClose} />}
          {selectedSetting?.id === 2 && (
           <PaymentSettings/>
          )}
          {/* {selectedSetting?.id === 3 && (
            <TotalLate/>
          )} */}
          {selectedSetting?.id === 4 && (
            <Typography>Language Management Settings...</Typography>
          )}
          {selectedSetting?.id === 5 && (
            <Typography>Language Management Settings...</Typography>
          )}
        </CardContent>
      </Dialog>
    </Card>
  );
}
