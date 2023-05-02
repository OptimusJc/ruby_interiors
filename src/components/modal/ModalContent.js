import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

("react-dom");
import fetchToken from "../../utils/fetchToken";
import postStkUtil from "../../utils/postStkUtil";

const ModalContent = ({ show, onClose, amount }) => {
	const [isBrowser, setIsBrowser] = useState(false);
	const [contact, setContact] = useState("");
	const [isProcessing, setIsProcessing] = useState(false);

	useEffect(() => {
		setIsBrowser(true);
	}, []);

	const handleCloseClick = (e) => {
		// e.preventDefault();
		onClose();
		setIsProcessing(false);
	};

	const modalContent = show ? (
		<div>
			<div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none ">
				<div className="relative w-auto my-6 mx-auto max-w-3xl bg-maroon-500 text-white-100 ">
					{/*content*/}
					<div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
						{isProcessing === false ? (
							<>
								{/*header*/}
								<div className="flex items-start justify-between p-5 border-b border-solid border-slate-200 rounded-t">
									<h4 className="text-xl font-semibold">Enter Phone Number:</h4>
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
								<div className="relative p-6 flex-auto text-black-100 text-sm">
									<input
										type="tel"
										placeholder="phone number"
										maxLength={16}
										value={contact}
										checked={contact || 0}
										onChange={(e) => setContact(e.target.value)}
										required
									/>

									<p className="text-white-100 font-medium py-4">
										Amount Due: <span className="font-bold pr-4">{amount}</span>
									</p>
								</div>
							</>
						) : (
							<>
								<div className="break-words w-80 p-4 text-base">
									<h4 className="text-lg capitalize font-semibold py-4">
										Request Sent
									</h4>
									<p>
										Kindly enter your pin on your phone to confirm your payment
										request immidiately.
									</p>
									<p className="pt-4">For assistance contact +254791333689</p>
								</div>
							</>
						)}
						{/*footer*/}
						<div className="flex items-center justify-end p-6 border-t border-solid border-slate-200 rounded-b">
							<button
								className={`${
									isProcessing ? "hidden" : ""
								} background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150`}
								type="button"
								onClick={handleCloseClick}
							>
								Cancel
							</button>

							{isProcessing ? (
								<button
									className="font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150 border-2 border-white-100"
									type="button"
									onClick={() => {
										handleCloseClick();
										setIsProcessing(() => false);
									}}
								>
									Ok
								</button>
							) : (
								<button
									className="font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
									type="button"
									onClick={async () => {
										if (contact.toString().length > 9) {
											setIsProcessing(() => true);
											const token = await fetchToken();
											await postStkUtil({ token, contact, amount });
											setContact(() => "");
										}
									}}
								>
									Confirm
								</button>
							)}
						</div>
					</div>
				</div>
			</div>
			<div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
		</div>
	) : null;

	if (isBrowser) {
		return createPortal(modalContent, document.getElementById("modal-root"));
	} else {
		return null;
	}
};

export default ModalContent;
