import { useFormik } from "formik";
import type { Reader } from "../../models";
import { ModalForm } from "../../components/common";
import { TextField } from "@mui/material";

type FormValues = Pick<Reader, "first_name" | "last_name" | "email">;

type Props = {
  onSumbit: (values: FormValues) => void;
  initialValues: FormValues;
  onClose: VoidFunction;
};

export const EditReaderModalForm = ({
  onClose,
  initialValues,
  onSumbit,
}: Props) => {
  const formContext = useFormik<Props["initialValues"]>({
    initialValues,
    onSubmit: (values) => {
      onSumbit(values);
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
