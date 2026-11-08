import type { UseFormProps } from "react-hook-form";

type OmitUseFormProps = 'defaultValues' | 'values' | 'errors' | 'resetOptions' | 'context' | 'resolver';
type FormConfig = Omit<UseFormProps, OmitUseFormProps>;

export const FORM_CONFIG_DEFAUT: FormConfig = {
  reValidateMode: 'onSubmit',
}