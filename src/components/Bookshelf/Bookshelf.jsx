import { useState } from 'react';


const Bookshelf = () => {
  const [books, setBooks] = useState([
    { title: 'The Pillow Book of Sei Shōnagon', author: 'Sei Shōnagon' },
    { title: 'The Housemaid', author: 'Freida McFadden' },
  ]);

  const [newBook, setNewBook] = useState({
    title: '',
    author: ''
  });


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewBook({
      ...newBook,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (newBook.title.trim() === '' || newBook.author.trim() === '') return;

    setBooks([
      ...books,
      newBook
    ]);
  };

  return (
    <div className="bookshelfDiv">
      <div className="formDiv">
        <h3>Add a Book</h3>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Title:</label>
            <input 
              type="text"
              name="title"
              value={newBook.title}
              onChange={handleInputChange} 
            />
          </div>
          <button type="submit">Add Book</button>
        </form>
      </div>
      <div className="bookCardsDiv">
        <h3>Bookshelf</h3>
        {books.map((book, index) => (

          <div key={index} className="bookCard">
            <h4>{book.title}</h4>
            <p>by {book.author}</p>
          </div>
      ))}
      </div>
    </div>
  );
};


export default Bookshelf;
