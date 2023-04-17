import { Blogs } from "../../../utils/PropTypes";

const BlogPost: React.FC<Blogs> = ({ title }) => {
	return <h1>{title}</h1>;
};

export default BlogPost;
