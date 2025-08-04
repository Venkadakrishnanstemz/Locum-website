import { InputLabel, TextField, Box, Typography } from "@mui/material";
import { forwardRef } from "react";
import { inputFieldStyle } from "./style";



export const InputField = forwardRef<HTMLDivElement>(
  (props, ref) => {
    const {
      className = "",
      sx = {},
      rootSx,
      type = "text",
      label,
      isLabelRequired = true,
      isErrorRequired = true,
      value,
      inputStyle,
      handleChange,
      labelStyle,
      labelVariant = "standard",
      placeholder = "",
      fullWidth = false,
      required,
      error,
      errorMessage,
      variant,
      InputProps,
      ...rest
    } = props;

    return (
      <Box
        sx={[
          rootSx ? rootSx : inputFieldStyle.rootSx,
          {
            "& .MuiFilledInput-root.Mui-error": {
              border: "1px solid #F44F5A",
            },
            "& .MuiFilledInput-root": {
              backgroundColor: "#fff !important",
              "&.Mui-disabled": {
                backgroundColor: "#0000001f !important",
              },
            },
            "& .MuiFilledInput-input": {
              lineHeight: "20px",
            },
            "& .MuiInputLabel-root": {
              fontSize: "14px",
              color: "#3B3B3B",
              fontWeight: 400,
              lineHeight: "20px",
            },
            "& .MuiFormHelperText-root": {
              marginInlineEnd: "14px",
              marginInlineStart: "10px",
              textAlign: "start",
            },
          },
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
        className={className}
        ref={ref}
      >
        {isLabelRequired &&
          labelVariant === "standard" &&
          variant !== "filled" && (
            <InputLabel sx={{ ...inputFieldStyle.labelStyle, ...labelStyle }}>
              {label} {required && <span>*</span>}
            </InputLabel>
          )}

        <TextField
          value={value}
          type={type}
          onChange={handleChange}
          error={error}
          placeholder={placeholder}
          fullWidth={fullWidth}
          variant={variant}
          InputProps={InputProps}
          sx={{ ...inputFieldStyle.textFieldSx, ...inputStyle }}
          {...rest}
        />
        {isErrorRequired && (
          <Typography sx={{ fontSize: "12px" }} color="error">
            {error && errorMessage}
          </Typography>
        )}
      </Box>
    );
  }
);

InputField.displayName = "InputField";
