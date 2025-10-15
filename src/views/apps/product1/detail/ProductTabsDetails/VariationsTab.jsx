"use client"

import { useState } from "react"
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  IconButton,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from "@mui/material"

import CustomTextField from "@/@core/components/mui/TextField"
import ColorOptionPicker from "../ColorOptionPicker"
import ImageOptionUploader from "../fileUploadSingle"
import FileUploaderMultiple from "../fileUploaderMultiple"
import { Grid } from "@mui/system"
import { useproductContext } from "@/contexts/productContext"

const VariationsTab = () => {
  const { handleFormChange, formData } = useproductContext()

  const [editVariantDialog, setEditVariantDialog] = useState({
    open: false,
    variant: null,
    index: -1
  })

  // --- Variation Handlers ---
  const handleAddVariation = () => {
    const newVariation = {
      id: Date.now(),
      name: "",
      type: "text",
      options: [{ id: Date.now() + 1, label: "", value: "" }]
    }
    handleFormChange("productVariations", [
      ...(formData.productVariations || []),
      newVariation
    ])
  }

  const handleRemoveVariation = id => {
    handleFormChange(
      "productVariations",
      formData.productVariations.filter(v => v.id !== id)
    )
  }

  const handleVariationChange = (variationId, field, value) => {
    handleFormChange(
      "productVariations",
      formData.productVariations.map(v =>
        v.id === variationId ? { ...v, [field]: value } : v
      )
    )
  }

  const handleAddOption = variationId => {
    handleFormChange(
      "productVariations",
      formData.productVariations.map(v =>
        v.id === variationId
          ? {
            ...v,
            options: [...v.options, { id: Date.now(), label: "", value: "" }]
          }
          : v
      )
    )
  }

  const handleRemoveOption = (variationId, optionId) => {
    handleFormChange(
      "productVariations",
      formData.productVariations.map(v =>
        v.id === variationId
          ? { ...v, options: v.options.filter(o => o.id !== optionId) }
          : v
      )
    )
  }

  const handleOptionChange = (variationId, optionId, field, value) => {
    handleFormChange(
      "productVariations",
      formData.productVariations.map(v =>
        v.id === variationId
          ? {
            ...v,
            options: v.options.map(o =>
              o.id === optionId ? { ...o, [field]: value } : o
            )
          }
          : v
      )
    )
  }
  const generateVariants = () => {
    const variations = formData.productVariations
    if (!variations.length) return

    // helper to create cartesian product
    const cartesian = (a, b) =>
      [].concat(...a.map(d => b.map(e => [].concat(d, e))))

    // collect all variation options with their type
    const optionSets = variations.map(v =>
      v.options.map(o => ({
        name: `${v.name}: ${o.label}`,
        value: o.value,
        type: v.type
      }))
    )

    // get all possible combinations of variations
    let combos = optionSets.reduce((a, b) => cartesian(a, b), [[]])

    // create new variant objects
    const newVariants = combos.map((combo, index) => {
      const name = combo.map(c => c.name).join(" / ")

      // find image option (if any) to set as thumbnail
      const imageOption = combo.find(c => c.type === "image" && c.value)

      return {
        id: Date.now() + index,
        name,
        price: "",
        happeningPrice: "",
        sku: "",
        quantity: "",
        thumbnail: imageOption ? imageOption.value : "", // ✅ only thumbnail updated
        images: [] // 👈 keep empty
      }
    })

    // update formData.variants
    handleFormChange("variants", newVariants)
  }


  const handleRemoveVariant = id => {
    handleFormChange(
      "variants",
      formData.variants.filter(v => v.id !== id)
    )
  }

  const handleEditVariant = (variant, index) => {
    setEditVariantDialog({ open: true, variant: { ...variant }, index })
  }

  const handleSaveVariant = () => {
    const { variant, index } = editVariantDialog
    console.log("vv",  variant);
    
    handleFormChange(
      "variants",
      formData.variants.map((v, i) => (i === index ? variant : v))
    )
    setEditVariantDialog({ open: false, variant: null, index: -1 })
  }

  return (
    <Card>
      <CardHeader
        className="bg-yellow-200"
        title={
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Checkbox
              sx={{
                mr: 2,
                color: "purple",
                "&.Mui-checked": { color: "red" }
              }}
              checked={formData.hasVariants}
              onChange={e => {
                const checked = e.target.checked

                handleFormChange("hasVariants", checked)
                if (!checked) {
                  handleFormChange("productVariations", [])
                  handleFormChange("variants", [])
                }
              }}
            />
            <Typography className="text-yellow-900">
              This product has Variations
            </Typography>
          </Box>
        }
      />

      {formData.hasVariants && (
        <CardContent>
          {/* Variations Builder */}
          {(formData.productVariations || []).map(variation => (
            <Paper key={`var_${variation.id}`} sx={{ p: 3, mt: 4, position: "relative" }}>
              <IconButton
                aria-label="remove variation"
                onClick={() => handleRemoveVariation(variation.id)}
                sx={{ position: "absolute", top: 0, right: 8 }}
              >
                <i className="tabler-x" />
              </IconButton>

              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <CustomTextField
                    fullWidth
                    label="Name*"
                    value={variation.name}
                    onChange={e =>
                      handleVariationChange(variation.id, "name", e.target.value)
                    }
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <CustomTextField
                    select
                    fullWidth
                    label="Type*"
                    value={variation.type}
                    onChange={e =>
                      handleVariationChange(variation.id, "type", e.target.value)
                    }
                  >
                    <MenuItem value="text">Text</MenuItem>
                    <MenuItem value="color">Color</MenuItem>
                    <MenuItem value="image">Image</MenuItem>
                  </CustomTextField>
                </Grid>
              </Grid>

              <Typography variant="subtitle2" sx={{ mt: 3, mb: 2 }}>
                Options
              </Typography>

              {(variation.options || []).map((option, optIndex) => (
                <Grid container spacing={2} key={`opt_${option.id}`} sx={{ mb: 1 }}>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <CustomTextField
                      fullWidth
                      label="Label*"
                      value={option.label}
                      onChange={e =>
                        handleOptionChange(
                          variation.id,
                          option.id,
                          "label",
                          e.target.value
                        )
                      }
                    />
                  </Grid>

                  {variation.type === "color" && (
                    <Grid size={{ xs: 12, md: 4 }}>
                      <ColorOptionPicker
                        initialColor={option.value}
                        onChange={color =>
                          handleOptionChange(variation.id, option.id, "value", color)
                        }
                        label={`Option ${optIndex + 1} Color`}
                      />
                    </Grid>
                  )}

                  {variation.type === "image" && (
                    <Grid xs={12} md={4}>
                      <ImageOptionUploader
                        initialImageUrl={option.value}
                        onChange={url =>
                          handleOptionChange(variation.id, option.id, "value", url)
                        }
                        label={`Option ${optIndex + 1} Image`}
                      />
                    </Grid>
                  )}

                  <Grid size={{ xs: 12, md: 4 }}>
                    <Button
                      variant="outlined"
                      className="mt-5"
                      color="error"
                      onClick={() => handleRemoveOption(variation.id, option.id)}
                      disabled={variation.options.length <= 1}
                    >
                      Remove
                    </Button>
                  </Grid>
                </Grid>
              ))}

              <Button onClick={() => handleAddOption(variation.id)} sx={{ mt: 2 }}>
                Add Row
              </Button>
            </Paper>
          ))}

          <Box sx={{ mt: 4, display: "flex", gap: 2 }}>
            <Button variant="contained" onClick={handleAddVariation}>
              Add Variation
            </Button>
            <Button
              variant="outlined"
              onClick={generateVariants}
              disabled={!formData.productVariations.length}
            >
              Generate Variants
            </Button>
          </Box>

          {/* Variants Table */}
          {formData.variants.length > 0 && (
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6">Product Variants</Typography>
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Variant</TableCell>
                      <TableCell>Price</TableCell>
                      <TableCell>Happening Price</TableCell>
                      <TableCell>SKU</TableCell>
                      <TableCell>Stock</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {formData.variants.map((variant, index) => (
                      <TableRow key={variant.id}>
                        <TableCell>{variant.name}</TableCell>
                        <TableCell>{variant.price}</TableCell>
                        <TableCell>{variant.happeningPrice}</TableCell>
                        <TableCell>{variant.sku}</TableCell>
                        <TableCell>{variant.quantity}</TableCell>
                        <TableCell>
                          <IconButton onClick={() => handleEditVariant(variant, index)}>
                            <i className="tabler-edit" />
                          </IconButton>
                          <IconButton onClick={() => handleRemoveVariant(variant.id)}>
                            <i className="tabler-trash" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Edit Variant Dialog */}
          <Dialog
            open={editVariantDialog.open}
            onClose={() => setEditVariantDialog({ open: false, variant: null, index: -1 })}
            maxWidth="md"
            fullWidth
          >
            <DialogTitle>Variant Detailst</DialogTitle>
            <DialogContent>
              {editVariantDialog.variant && (
                <Grid container spacing={3} sx={{ mt: 1 }}>
                  <Grid size={{ xs: 12, md: 12 }}>
                    <Typography variant="h6">{editVariantDialog.variant.name}</Typography>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <CustomTextField
                      fullWidth
                      label="Original MRP"
                      value={editVariantDialog.variant.price}
                      onChange={e => {
                        const value = e.target.value.replace(/\D/g, '');
                        setEditVariantDialog(prev => ({
                          ...prev,
                          variant: { ...prev.variant, price: value }
                        }));
                      }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <CustomTextField
                      fullWidth
                      label="Zamboree Price"
                      value={editVariantDialog.variant.happeningPrice}
                      onChange={e => {
                        let value = e.target.value.replace(/\D/g, '');
                        const originalPrice = Number(editVariantDialog.variant.price || 0);

                        // Ensure Zamboree Price does not exceed Original MRP
                        if (Number(value) > originalPrice) {
                          value = originalPrice.toString();
                        }

                        setEditVariantDialog(prev => ({
                          ...prev,
                          variant: { ...prev.variant, happeningPrice: value }
                        }));
                      }}
                    />
                  </Grid>




                  <Grid size={{ xs: 12, md: 6 }}>
                    <CustomTextField
                      fullWidth
                      label="SKU"
                      value={editVariantDialog.variant.sku}
                      onChange={e =>
                        setEditVariantDialog(prev => ({
                          ...prev,
                          variant: { ...prev.variant, sku: e.target.value }
                        }))
                      }
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <CustomTextField
                      fullWidth
                      label="Available Stock"
                      value={editVariantDialog.variant.quantity}
                      onChange={e => {
                        const value = e.target.value.replace(/\D/g, '');
                        setEditVariantDialog(prev => ({
                          ...prev,
                          variant: { ...prev.variant, quantity: value }
                        }));
                      }}
                    />

                  </Grid>

                  

                  <Grid size={{ xs: 12, md: 12 }}>
                    <Box sx={{ border: "1px dashed #ccc", p: 2, borderRadius: 2 }}>
                      <FileUploaderMultiple
                        maxFiles={6}
                        acceptedFormats={["image/jpeg", "image/png", "image/webp"]}
                        onFileSelect={urls =>
                          setEditVariantDialog(prev => ({
                            ...prev,
                            variant: { ...prev.variant, images: urls }
                          }))
                        }
                        initialImages={editVariantDialog.variant?.images || []}
                        thumbnailImage = {editVariantDialog.variant.thumbnail}
                      />
                    </Box>
                  </Grid>
                </Grid>
              )}
            </DialogContent>

            <DialogActions>
              <Button onClick={() => setEditVariantDialog({ open: false, variant: null, index: -1 })}>
                Cancel
              </Button>
              <Button variant="contained" onClick={handleSaveVariant}>
                Save
              </Button>
            </DialogActions>
          </Dialog>
        </CardContent>
      )}
    </Card>
  )
}

export default VariationsTab
