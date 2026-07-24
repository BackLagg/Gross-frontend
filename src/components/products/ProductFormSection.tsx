import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import {
  Alert,
  Box,
  Button,
  Grid,
  Stack,
  TextField,
} from '@mui/material';
import { FormEvent, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ContentPaper } from '@/components/common/ContentPaper';
import { PageContainer } from '@/components/common/PageContainer';
import {
  Product,
  useCreateProductMutation,
  useUpdateProductMutation,
} from '@/store/api';

interface ProductFormSectionProps {
  editingProduct: Product | null;
  onCancelEdit: () => void;
}

const emptyForm = {
  name: '',
  category: '',
  calories: 0,
  quantity: 1,
  expiresAt: '',
};

export function ProductFormSection({
  editingProduct,
  onCancelEdit,
}: ProductFormSectionProps) {
  const { t } = useTranslation();
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');
  const [createProduct, createState] = useCreateProductMutation();
  const [updateProduct, updateState] = useUpdateProductMutation();

  useEffect(() => {
    if (editingProduct) {
      setForm({
        name: editingProduct.name,
        category: editingProduct.category,
        calories: editingProduct.calories,
        quantity: editingProduct.quantity,
        expiresAt: editingProduct.expiresAt.slice(0, 10),
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingProduct]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (editingProduct) {
      await updateProduct({
        productId: editingProduct._id,
        payload: form,
      }).unwrap();
      onCancelEdit();
    } else {
      await createProduct(form).unwrap();
      setForm(emptyForm);
    }
    setMessage(t('productForm.saved'));
  };

  const isLoading = createState.isLoading || updateState.isLoading;

  return (
    <PageContainer
      title={editingProduct ? t('productForm.titleEdit') : t('productForm.titleAdd')}
    >
      <ContentPaper sx={{ p: { xs: 2, md: 3 }, width: '100%' }}>
        <Stack spacing={2} component="form" onSubmit={onSubmit}>
          <Alert severity="info">{t('productForm.hint')}</Alert>
          {message && <Alert severity="success">{message}</Alert>}
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6, xl: 4 }}>
              <TextField
                label={t('products.name')}
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                required
                fullWidth
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6, xl: 4 }}>
              <TextField
                label={t('products.category')}
                value={form.category}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, category: event.target.value }))
                }
                fullWidth
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4, xl: 2 }}>
              <TextField
                type="number"
                label={t('products.calories')}
                value={form.calories}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, calories: Number(event.target.value) }))
                }
                fullWidth
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4, xl: 2 }}>
              <TextField
                type="number"
                label={t('products.quantity')}
                value={form.quantity}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, quantity: Number(event.target.value) }))
                }
                fullWidth
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4, xl: 4 }}>
              <TextField
                type="date"
                label={t('products.expiresAt')}
                value={form.expiresAt}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, expiresAt: event.target.value }))
                }
                slotProps={{ inputLabel: { shrink: true } }}
                required
                fullWidth
              />
            </Grid>
          </Grid>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Button
              type="submit"
              variant="contained"
              startIcon={<SaveOutlinedIcon />}
              disabled={isLoading}
            >
              {t('common.save')}
            </Button>
            {editingProduct && (
              <Button variant="outlined" onClick={onCancelEdit}>
                {t('common.cancel')}
              </Button>
            )}
          </Box>
        </Stack>
      </ContentPaper>
    </PageContainer>
  );
}
