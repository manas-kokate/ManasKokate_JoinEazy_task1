import Modal from "../common/Modal";
import Button from "../common/Button";

export default function SubmitConfirmModal({ assignment, onCancel, onConfirm }) {
    return (
        <Modal
            open={Boolean(assignment)}
            onClose={onCancel}
            title="Final confirmation"
            footer={
                <>
                    <Button variant="secondary" onClick={onCancel}>
                        Not yet
                    </Button>
                    <Button onClick={onConfirm}>Confirm submission</Button>
                </>
            }
        >
            <p>
                You are marking{" "}
                <strong className="text-slate-900">{assignment?.title}</strong> as
                submitted.
            </p>
            <p className="mt-2 text-sm">
                Make sure your work is uploaded to the Drive link. This action cannot be
                undone.
            </p>
        </Modal>
    );
}