import React, { useState } from 'react';
import {
  Button,
  TextField,
  Box,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
  Paper,
  Typography
} from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import loggingMiddleware from 'C:\\Users\\user\\OneDrive\\Desktop\\React\\22L31A4436\\middleware\\loggingMiddleware.js';
import '../design/URlForm.css'; // import custom css

const URLForm = ({ setShortenedUrls }) => {
  const [inputs, setInputs] = useState([{ longUrl: '', shortCode: '', validity: '' }]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleAddInput = () => {
    if (inputs.length < 5) setInputs([...inputs, { longUrl: '', shortCode: '', validity: '' }]);
  };

  const handleRemoveInput = (index) => {
    const newInputs = inputs.filter((_, i) => i !== index);
    setInputs(newInputs);
  };

  const handleChange = (index, event) => {
    const newInputs = [...inputs];
    newInputs[index][event.target.name] = event.target.value;
    setInputs(newInputs);
  };

  const validateUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    loggingMiddleware.logFormSubmission('URLForm', inputs);

    for (const input of inputs) {
      if (!validateUrl(input.longUrl)) {
        setError(`Invalid URL: ${input.longUrl}`);
        setSuccess('');
        setOpenSnackbar(true);
        return;
      }
      if (input.validity && (!Number.isInteger(Number(input.validity)) || Number(input.validity) <= 0)) {
        setError('Validity must be a positive integer.');
        setSuccess('');
        setOpenSnackbar(true);
        return;
      }
    }

    try {
      const response = {
        data: inputs.map(input => ({
          shortUrl: `http://short.url/${input.shortCode || Math.random().toString(36).substring(7)}`,
          originalUrl: input.longUrl,
          expiresAt: new Date(new Date().getTime() + (input.validity || 60) * 60000).toISOString()
        }))
      };

      setShortenedUrls(response.data);
      setError('');
      setSuccess('✅ URLs shortened successfully!');
      setInputs([{ longUrl: '', shortCode: '', validity: '' }]);
      setOpenSnackbar(true);

    } catch (error) {
      loggingMiddleware.logError(error);
      setError('Failed to shorten URLs. Please try again.');
      setSuccess('');
      setOpenSnackbar(true);
    }
  };

  const handleCloseSnackbar = (_, reason) => {
    if (reason === 'clickaway') return;
    setOpenSnackbar(false);
  };

  return (
    <Paper className="urlform-container" elevation={6}>
      <Typography className="urlform-title">
        ✨ Enter URLs to Shorten
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        {inputs.map((input, index) => (
          <Box key={index} className="urlform-input-row">
            <TextField
              name="longUrl"
              label="Long URL"
              variant="outlined"
              fullWidth
              required
              value={input.longUrl}
              onChange={(e) => handleChange(index, e)}
              className="urlform-input"
            />
            <TextField
              name="shortCode"
              label="Custom Code"
              variant="outlined"
              value={input.shortCode}
              onChange={(e) => handleChange(index, e)}
              className="urlform-input small"
            />
            <TextField
              name="validity"
              label="Validity (mins)"
              type="number"
              variant="outlined"
              value={input.validity}
              onChange={(e) => handleChange(index, e)}
              className="urlform-input small"
            />
            {inputs.length > 1 && (
              <Tooltip title="Remove URL">
                <IconButton onClick={() => handleRemoveInput(index)}>
                  <RemoveCircleOutlineIcon className="remove-icon" />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        ))}
        <Box className="urlform-actions">
          <Tooltip title="Add another URL (up to 5)">
            <span>
              <IconButton onClick={handleAddInput} disabled={inputs.length >= 5}>
                <AddCircleOutlineIcon className="add-icon" />
              </IconButton>
            </span>
          </Tooltip>
          <Button type="submit" variant="contained" className="urlform-submit">
            🚀 Shorten URLs
          </Button>
        </Box>
      </Box>
      <Snackbar open={openSnackbar} autoHideDuration={6000} onClose={handleCloseSnackbar}>
        <Alert
          onClose={handleCloseSnackbar}
          severity={error ? 'error' : 'success'}
          className="urlform-alert"
        >
          {error || success}
        </Alert>
      </Snackbar>
    </Paper>
  );
};

export default URLForm;
