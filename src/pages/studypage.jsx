import {Link} from "react-router-dom";

function Study() {
    return (
        <div>
           <h1>Study Area</h1>

              <Link to="/">
            <button>Back to Librarian's Office</button>
              </Link>

              <Link to="/booksection">
            <button>Go to Bookshelves</button>
           </Link>
           
        </div>
    )
}  
export default Study;