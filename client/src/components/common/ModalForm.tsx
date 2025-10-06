import {
  Button,
  Dialog,
  DialogActions,
  DialogTitle,
  type DialogProps,
} from "@mui/material";
import type { ReactNode } from "react";
import type { FormikHandlers } from "formik";

type Props = Omit<DialogProps, "open" | "onSubmit"> & {
  title: string;
  children: ReactNode;
  onSubmit: FormikHandlers["handleSubmit"];
};

export const ModalForm = ({
  title,
  onSubmit,
  children,
  ...dialogProps
}: Props) => {
  return (
    <Dialog
      {...dialogProps}
      open
      slotProps={{ paper: { sx: { width: "600px" } } }}
    >
      <DialogTitle>{title}</DialogTitle>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          padding: "8px 24px",
        }}
        onSubmit={onSubmit}
      >
        {children}
        <DialogActions>
          <Button onClick={dialogProps?.onClose as VoidFunction}>
            Закрыть
          </Button>
          <Button type="submit" variant="contained">
            Подтвердить
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
