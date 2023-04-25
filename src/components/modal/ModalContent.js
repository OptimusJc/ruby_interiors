import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
("react-dom");
import globalPayment from "../../utils/globalPayment";
import globalPickPaymentsData from "../../utils/globalPickPaymentsData";
import postStk from "../../../src/pages/api/postStk";

const ModalContent = ({ show, onClose, amount }) => {
	const [isBrowser, setIsBrowser] = useState(false);
	const [contact, setContact] = useState();

	useEffect(() => {
		setIsBrowser(true);
	}, []);

	const handleCloseClick = (e) => {
		e.preventDefault();
		onClose();
	};

	const modalContent = show ? (
		<>
			<div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none ">
				<div className="relative w-auto my-6 mx-auto max-w-3xl bg-maroon-500 text-white-100 ">
					{/*content*/}
					<div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
						{/*header*/}
						<div className="flex items-start justify-between p-5 border-b border-solid border-slate-200 rounded-t">
							<h4 className="text-2xl font-semibold">Enter Phone Number:</h4>
							<button
								className="p-1 ml-auto bg-transparent border-0 text-black opacity-5 float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
								onClick={handleCloseClick}
							>
								<span className="bg-transparent text-black opacity-5 h-6 w-6 text-2xl block outline-none focus:outline-none">
									×
								</span>
							</button>
						</div>
						{/*body*/}
						<div className="relative p-6 flex-auto text-black-100">
							<input
								type="tel"
								placeholder="phone number"
								maxLength={10}
								value={contact}
								checked={contact || 0}
								onChange={(e) => setContact(e.target.value)}
							/>

							<h5 className="text-white-100 text-base font-medium py-4">
								Amount Due:{" "}
								<span className="text-black-100 font-bold pr-4">{amount}</span>
							</h5>
						</div>
						{/*footer*/}
						<div className="flex items-center justify-end p-6 border-t border-solid border-slate-200 rounded-b">
							<button
								className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
								type="button"
								onClick={handleCloseClick}
							>
								Cancel
							</button>
							<button
								className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
								type="button"
								onClick={() => {
									globalPayment();
									handleCloseClick;
								}}
							>
								Confirm
							</button>
						</div>
					</div>
				</div>
			</div>
			<div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
		</>
	) : null;

	if (isBrowser) {
		return createPortal(modalContent, document.getElementById("modal-root"));
	} else {
		return null;
	}
};

export default ModalContent;
