import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import {
  Box,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ContentPaper } from '@/components/common/ContentPaper';
import { PageContainer } from '@/components/common/PageContainer';
import {
  Product,
  useDeleteProductMutation,
  useGetProductsQuery,
} from '@/store/api';
import { useRtkQuerySuspense } from '@/hooks/useRtkQuerySuspense';

interface ProductsSectionProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (productId: string) => void;
}

export function ProductsSection({ products, onEdit, onDelete }: ProductsSectionProps) {
  const { t, i18n } = useTranslation();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return products;
    }
    return products.filter(
      (item) =>
        item.name.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized),
    );
  }, [products, query]);

  const locale = i18n.language.startsWith('ru') ? 'ru-RU' : 'en-US';

  return (
    <PageContainer
      title={t('products.title')}
      action={
        <TextField
          size="small"
          label={t('common.search')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          sx={{ width: { xs: '100%', md: 360 } }}
        />
      }
    >
      <TableContainer component={ContentPaper} sx={{ width: '100%' }}>
        <Table sx={{ minWidth: 960 }}>
          <TableHead>
            <TableRow>
              <TableCell>{t('products.name')}</TableCell>
              <TableCell>{t('products.category')}</TableCell>
              <TableCell>{t('products.calories')}</TableCell>
              <TableCell>{t('products.quantity')}</TableCell>
              <TableCell>{t('products.expiresAt')}</TableCell>
              <TableCell>{t('products.source')}</TableCell>
              <TableCell>{t('products.status')}</TableCell>
              <TableCell align="right">{t('common.actions')}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map((product) => (
              <TableRow key={product._id} hover>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>{product.calories}</TableCell>
                <TableCell>{product.quantity}</TableCell>
                <TableCell>
                  {new Date(product.expiresAt).toLocaleDateString(locale)}
                </TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    label={t(`products.sources.${product.source}`)}
                    variant="outlined"
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    label={t(`products.statuses.${product.status}`)}
                    color={product.status === 'in_stock' ? 'success' : 'default'}
                  />
                </TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => onEdit(product)} aria-label={t('common.edit')}>
                    <EditOutlinedIcon />
                  </IconButton>
                  <IconButton
                    onClick={() => {
                      if (window.confirm(t('products.deleteConfirm'))) {
                        onDelete(product._id);
                      }
                    }}
                    aria-label={t('common.delete')}
                    color="error"
                  >
                    <DeleteOutlinedIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={8}>
                  <Box sx={{ py: 4, textAlign: 'center' }}>
                    <Typography color="text.secondary">{t('products.empty')}</Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </PageContainer>
  );
}

interface ProductsSectionContainerProps {
  onEdit: (product: Product) => void;
}

export function ProductsSectionContainer({ onEdit }: ProductsSectionContainerProps) {
  const query = useGetProductsQuery();
  const products = useRtkQuerySuspense(query, 'getProducts', undefined);
  const [deleteProduct] = useDeleteProductMutation();

  return (
    <ProductsSection
      products={products}
      onEdit={onEdit}
      onDelete={(productId) => {
        void deleteProduct(productId);
      }}
    />
  );
}
