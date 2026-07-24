import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import QrCode2OutlinedIcon from '@mui/icons-material/QrCode2Outlined';
import {
  Alert,
  Box,
  Button,
  Grid,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { ChangeEvent, FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ContentPaper } from '@/components/common/ContentPaper';
import { PageContainer } from '@/components/common/PageContainer';
import { useBarcodeScanMutation, useScanProductMutation } from '@/store/api';

export function ScanSection() {
  const { t } = useTranslation();
  const [productHint, setProductHint] = useState('');
  const [barcode, setBarcode] = useState('');
  const [imageMimeType, setImageMimeType] = useState('image/jpeg');
  const [imageBase64, setImageBase64] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | 'warning'; text: string } | null>(
    null,
  );
  const [scanProduct, scanState] = useScanProductMutation();
  const [barcodeScan, barcodeState] = useBarcodeScanMutation();

  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    setImageMimeType(file.type);
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result?.toString() ?? '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      setImageBase64(base64);
    };
    reader.readAsDataURL(file);
  };

  const onScanSubmit = async (event: FormEvent) => {
    event.preventDefault();
    try {
      const response = await scanProduct({
        imageMimeType,
        imageBase64,
        productHint,
      }).unwrap();
      setFeedback({
        type: response.requiresReview ? 'warning' : 'success',
        text: response.requiresReview ? t('scan.reviewRequired') : t('scan.scanSuccess'),
      });
      setProductHint('');
      setImageBase64('');
    } catch {
      setFeedback({ type: 'error', text: t('scan.scanFailed') });
    }
  };

  const onBarcodeSubmit = async (event: FormEvent) => {
    event.preventDefault();
    try {
      const response = await barcodeScan({ barcode }).unwrap();
      setFeedback({
        type: response.requiresReview ? 'warning' : 'success',
        text: response.requiresReview ? t('scan.reviewRequired') : t('scan.scanSuccess'),
      });
      setBarcode('');
    } catch {
      setFeedback({ type: 'error', text: t('scan.scanFailed') });
    }
  };

  return (
    <PageContainer title={t('scan.title')}>
      {feedback && <Alert severity={feedback.type}>{feedback.text}</Alert>}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, xl: 7 }}>
          <ContentPaper sx={{ p: { xs: 2, md: 3 }, height: '100%' }}>
            <Stack spacing={2} component="form" onSubmit={onScanSubmit}>
              <Typography variant="h6">{t('scan.aiTitle')}</Typography>
              <TextField
                label={t('scan.productHint')}
                value={productHint}
                onChange={(event) => setProductHint(event.target.value)}
                fullWidth
              />
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ alignItems: 'center' }}>
                <Button variant="outlined" component="label" startIcon={<CloudUploadOutlinedIcon />}>
                  {t('scan.upload')}
                  <input hidden type="file" accept="image/jpeg,image/png,image/webp" onChange={onFileChange} />
                </Button>
                <Typography variant="body2" color="text.secondary">
                  {t('scan.uploadHelp')}
                </Typography>
              </Stack>
              {imageBase64 && (
                <Typography variant="body2" color="success.main">
                  {imageMimeType} · ready
                </Typography>
              )}
              <Box>
                <Button type="submit" variant="contained" disabled={scanState.isLoading || !imageBase64}>
                  {scanState.isLoading ? t('scan.scanning') : t('scan.scanButton')}
                </Button>
              </Box>
            </Stack>
          </ContentPaper>
        </Grid>
        <Grid size={{ xs: 12, xl: 5 }}>
          <ContentPaper sx={{ p: { xs: 2, md: 3 }, height: '100%' }}>
            <Stack spacing={2} component="form" onSubmit={onBarcodeSubmit}>
              <Typography variant="h6">{t('scan.barcodeTitle')}</Typography>
              <TextField
                label={t('scan.barcode')}
                value={barcode}
                onChange={(event) => setBarcode(event.target.value)}
                required
                fullWidth
              />
              <Box>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<QrCode2OutlinedIcon />}
                  disabled={barcodeState.isLoading}
                >
                  {barcodeState.isLoading ? t('common.loading') : t('scan.barcodeButton')}
                </Button>
              </Box>
            </Stack>
          </ContentPaper>
        </Grid>
      </Grid>
    </PageContainer>
  );
}
