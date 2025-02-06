import * as React from "react";
import Modal from "@mui/material/Modal";
import ClearIcon from "@mui/icons-material/Clear";

export default function BasicModal({
  open,
  handleClose,
  children,
  className,
  hideCloseButton,
  closeOnBackdropClick,
}) {
  return (
    <div>
      <Modal
        open={open}
        onClose={(event, reason) => {
          if (reason === "backdropClick") {
            handleClose();
          } else if (reason !== "backdropClick") {
            handleClose();
          }
        }}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
        className="modal-container"
      >
        <div id="modal-description" className={"modal-main " + ` ${className}`}>
          {children}
          <div
            className="f-s-19 pointer modal-close"
            onClick={handleClose} // Close when the close icon is clicked
          >
            {!hideCloseButton && <ClearIcon sx={{ fontSize: "2.4rem" }} />}
          </div>
        </div>
      </Modal>
    </div>
  );
}
