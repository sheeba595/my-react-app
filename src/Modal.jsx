// 6. Modal Component
export  default function Modal({ show, onClose, children }) {
if (!show) return null;
return (
<div className="modal">
<div className="modal-box">
{children}
<button onClick={onClose}>Close</button>
</div>
</div>
);
}