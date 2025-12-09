'use client';

import {
  TextField as AriaTextField,
  Label,
  Input,
  Text,
  TextFieldProps as AriaTextFieldProps,
} from 'react-aria-components';

interface TextFieldProps extends AriaTextFieldProps {
  label: string;
  description?: string;
  errorMessage?: string;
  placeholder?: string;
}

export function TextField({
  label,
  description,
  errorMessage,
  placeholder,
  ...props
}: TextFieldProps) {
  return (
    <AriaTextField {...props} className="flex flex-col gap-2">
      <Label className="text-sm font-medium text-foreground">
        {label}
      </Label>
      <Input
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      />
      {description && (
        <Text slot="description" className="text-xs text-secondary">
          {description}
        </Text>
      )}
      {errorMessage && (
        <Text slot="errorMessage" className="text-xs text-red-500">
          {errorMessage}
        </Text>
      )}
    </AriaTextField>
  );
}

