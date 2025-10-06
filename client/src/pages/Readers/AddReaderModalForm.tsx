import { TextField } from "@mui/material";
import { ModalForm } from "../../components/common";
import type { Reader } from "../../models";
import { useFormik } from "formik";
import { useCreateReader } from "../../api";

type Props = {
  onClose: VoidFunction;
};

type FormValues = Pick<Reader, "first_name" | "last_name" | "email">;

export const AddReaderModalFrom = ({ onClose }: Props) => {
  const readersMutation = useCreateReader();
  const formContext = useFormik<FormValues>({
    initialValues: {
      first_name: "",
      last_name: "",
      email: "",
    },

    onSubmit: (values) => {
      readersMutation.mutate(values);
      onClose();
    },
  });
  return (
    <ModalForm
      onClose={onClose}
      title="Добавить читателя"
      onSubmit={formContext.handleSubmit}
    >
      <TextField
        label="Фамилия"
        name="last_name"
        onChange={formContext.handleChange}
        onBlur={formContext.handleBlur}
        value={formContext.values.last_name}
      />
      <TextField
        label="Имя"
        name="first_name"
        onChange={formContext.handleChange}
        onBlur={formContext.handleBlur}
        value={formContext.values.first_name}
      />
      <TextField
        label="Почта"
        name="email"
        onChange={formContext.handleChange}
        onBlur={formContext.handleBlur}
        value={formContext.values.email}
      />
    </ModalForm>
  );
};
