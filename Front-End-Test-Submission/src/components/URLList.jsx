import React from 'react';
import { List, ListItem, ListItemText, Paper, Typography } from '@mui/material';
import '../design/URLList.css'; 

const URLList = ({ shortenedUrls }) => {
  if (shortenedUrls.length === 0) return null;

  return (
    <Paper className="urllist-container" elevation={3}>
      <Typography className="urllist-title">
        🔗 Shortened URLs
      </Typography>
      <List>
        {shortenedUrls.map((url, index) => (
          <ListItem key={index} className="urllist-item">
            <ListItemText
              primary={
                <a
                  href={url.shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="urllist-link"
                >
                  {url.shortUrl}
                </a>
              }
              secondary={`Original: ${url.originalUrl} | Expires: ${new Date(
                url.expiresAt
              ).toLocaleString()}`}
              className="urllist-text"
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default URLList;
