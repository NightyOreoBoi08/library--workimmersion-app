import { Link } from "react-router-dom";

function Section() {
    return (
        <div>
           <h1>Bookshelves</h1>

           <Link to="/">
            <button>Back to Librarian's Office</button>
           </Link>

           <Link to="/studypage">
            <button>Start reading</button>
           </Link>

        </div>
    )
}
export default Section;