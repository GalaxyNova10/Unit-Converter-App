// src/UnitConverter.js
import React, { useState, useEffect } from 'react';
import {
  Card, CardContent, Typography, Grid, TextField, Select,
  MenuItem, FormControl, InputLabel, IconButton
} from '@mui/material';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import convert from 'convert-units';

function UnitConverter() {
  const [inputValue, setInputValue] = useState(1);
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('ft');
  const [result, setResult] = useState(convert(1).from('m').to('ft'));
  const [measure, setMeasure] = useState('length');
  const [measures, setMeasures] = useState([]);
  const [units, setUnits] = useState([]);

  useEffect(() => {
    setMeasures(convert().measures());
  }, []);

  useEffect(() => {
    setUnits(convert().possibilities(measure));
    const measureUnits = convert().possibilities(measure);
    if (measureUnits.length > 1) {
      setFromUnit(measureUnits[0]);
      setToUnit(measureUnits[1]);
    }
  }, [measure]);

  useEffect(() => {
    if (inputValue && fromUnit && toUnit) {
      try {
        const conversionResult = convert(Number(inputValue)).from(fromUnit).to(toUnit);
        setResult(conversionResult.toFixed(4));
      } catch (error) {
        setResult("Invalid conversion");
      }
    }
  }, [inputValue, fromUnit, toUnit]);
  
  const handleSwapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };
  
  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(result).then(() => {
      alert('Result copied to clipboard!');
    });
  };

  return (
    // --- CHANGE 1: Increased maxWidth for a bigger card ---
    <Card sx={{ maxWidth: 1100, width: '100%', margin: 'auto', borderRadius: 4, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
      <CardContent sx={{ p: 4 }}>
        {/* --- CHANGE 2: Increased title size --- */}
        <Typography variant="h3" gutterBottom align="center">
          Unit Converter
        </Typography>
        {/* --- CHANGE 3: Increased spacing between elements --- */}
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12}>
            <FormControl fullWidth>
              <InputLabel>Measurement Type</InputLabel>
              <Select value={measure} label="Measurement Type" onChange={(e) => setMeasure(e.target.value)}>
                {measures.map((m) => <MenuItem key={m} value={m}>{m}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Value"
              type="number"
              fullWidth
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
          </Grid>
          <Grid item xs={5}>
            <FormControl fullWidth>
              <InputLabel>From</InputLabel>
              <Select value={fromUnit} label="From" onChange={(e) => setFromUnit(e.target.value)}>
                {units.map((u) => <MenuItem key={u} value={u}>{convert().describe(u).plural} ({u})</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={2} style={{ textAlign: 'center' }}>
            <IconButton onClick={handleSwapUnits} color="primary">
              <SwapHorizIcon fontSize="large" />
            </IconButton>
          </Grid>
          <Grid item xs={5}>
            <FormControl fullWidth>
              <InputLabel>To</InputLabel>
              <Select value={toUnit} label="To" onChange={(e) => setToUnit(e.target.value)}>
                {units.map((u) => <MenuItem key={u} value={u}>{convert().describe(u).plural} ({u})</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            {/* --- CHANGE 4: Increased result text size --- */}
            <Typography variant="h4" align="center" sx={{ mt: 3, fontWeight: 'bold' }}>
              Result: {result}
              <IconButton onClick={handleCopyToClipboard} size="small" sx={{ ml: 1 }}>
                <ContentCopyIcon />
              </IconButton>
            </Typography>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}

export default UnitConverter;