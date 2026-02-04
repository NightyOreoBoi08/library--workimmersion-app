import {Link} from "react-router-dom";


function Home() {
    return (
        <div>
           <h1>Librarian's Office</h1>

           <Link to="/booksection">
            <button>Go to Bookshelves</button>
           </Link>

              <Link to="/studypage">
            <button>Go to Study Page</button>
              </Link>
    </div>
    )
}

export default Home;