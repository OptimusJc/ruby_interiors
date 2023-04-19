type Content = {
	content: string;
};

const Loading: React.FC<Content> = ({ content }) => {
	return (
		<div>
			<p className="text-center font-medium text-base">Loading {content}</p>
		</div>
	);
};

export default Loading;
