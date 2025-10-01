"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  TextField,
  Button,
  Typography,
  IconButton
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { toast } from "react-toastify";
import punchService from "@/services/attendance/punchInOut.service";

const EditAttendanceDialog = ({ open, onClose, onSave, editData }) => {
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open && editData) {
      setForm({
        date: editData.date
          ? new Date(editData.date).toISOString().split("T")[0]
          : "",
        inTime: editData.punchIn?.time
          ? new Date(editData.punchIn.time)
              .toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false })
          : "",
        outTime: editData.punchOut?.time
          ? new Date(editData.punchOut.time)
              .toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false })
          : "",
        punchInLatitude: editData.punchIn?.lat || "",
        punchInLongitude: editData.punchIn?.lng || "",
        punchOutLatitude: editData.punchOut?.lat || "",
        punchOutLongitude: editData.punchOut?.lng || ""
      });
    }
  }, [open, editData]);

  const handleClose = () => {
    setForm({});
    if (onClose) onClose();
  };

  const buildPayload = () => {
    return {
      date: form.date || editData.date,
      punchIn: form.inTime
        ? {
            time: new Date(`${form.date}T${form.inTime}`),
            lat: parseFloat(form.punchInLatitude) || 0,
            lng: parseFloat(form.punchInLongitude) || 0
          }
        : editData.punchIn || null,
      punchOut: form.outTime
        ? {
            time: new Date(`${form.date}T${form.outTime}`),
            lat: parseFloat(form.punchOutLatitude) || 0,
            lng: parseFloat(form.punchOutLongitude) || 0
          }
        : editData.punchOut || null,
      status: editData.status || "Present",
      notes: editData.notes || ""
    };
  };

  const handleSave = async () => {
    if (!editData?._id) return toast.error("No record to update");

    try {
      setLoading(true);
      const payload = buildPayload();
      const res = await punchService.updateEntry(editData._id, payload);
      toast.success("Attendance updated successfully!");
      if (onSave) onSave(res.data);
      handleClose();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update attendance");
    } finally {
      setLoading(false);
    }
  };

  const handleGetLocation = (type) => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude?.toFixed(6);
        const lng = pos.coords.longitude?.toFixed(6);

        if (type === "in") {
          setForm((prev) => ({
            ...prev,
            punchInLatitude: lat,
            punchInLongitude: lng
          }));
          toast.success("Punch In location fetched!");
        } else {
          setForm((prev) => ({
            ...prev,
            punchOutLatitude: lat,
            punchOutLongitude: lng
          }));
          toast.success("Punch Out location fetched!");
        }
      },
      () => toast.error("Please allow location access")
    );
  };

  const isDisabled = !form.date || (!form.inTime && !form.outTime);

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
      <DialogTitle
        sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
      >
        Edit Attendance
        <IconButton onClick={handleClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          {/* Date */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              type="date"
              label="Date"
              InputLabelProps={{ shrink: true }}
              value={form.date || ""}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </Grid>

          {/* In & Out Time */}
          <Grid item xs={6}>
            <TextField
              fullWidth
              type="time"
              label="In Time"
              InputLabelProps={{ shrink: true }}
              value={form.inTime || ""}
              onChange={(e) => setForm({ ...form, inTime: e.target.value })}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              type="time"
              label="Out Time"
              InputLabelProps={{ shrink: true }}
              value={form.outTime || ""}
              onChange={(e) => setForm({ ...form, outTime: e.target.value })}
            />
          </Grid>

          {/* Punch In */}
          <Grid item xs={6}>
            <Typography variant="subtitle1" sx={{ mb: 1 }}>
              Punch In
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Longitude"
                  value={form.punchInLongitude || ""}
                  onChange={(e) =>
                    setForm({ ...form, punchInLongitude: e.target.value })
                  }
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Latitude"
                  value={form.punchInLatitude || ""}
                  onChange={(e) =>
                    setForm({ ...form, punchInLatitude: e.target.value })
                  }
                />
              </Grid>
              <Grid item xs={12}>
                <Button variant="outlined" onClick={() => handleGetLocation("in")}>
                  Get Location
                </Button>
              </Grid>
            </Grid>
          </Grid>

          {/* Punch Out */}
          <Grid item xs={6}>
            <Typography variant="subtitle1" sx={{ mb: 1 }}>
              Punch Out
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Longitude"
                  value={form.punchOutLongitude || ""}
                  onChange={(e) =>
                    setForm({ ...form, punchOutLongitude: e.target.value })
                  }
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Latitude"
                  value={form.punchOutLatitude || ""}
                  onChange={(e) =>
                    setForm({ ...form, punchOutLatitude: e.target.value })
                  }
                />
              </Grid>
              <Grid item xs={12}>
                <Button variant="outlined" onClick={() => handleGetLocation("out")}>
                  Get Location
                </Button>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={loading || isDisabled}
        >
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditAttendanceDialog;
