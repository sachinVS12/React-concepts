function Book(porps) {
  function clickHandler() {
    alert("Hello");
  }
  return (
    <>
      <h1>{porps.book.title}</h1>
      <p>{porps.book.author}</p>
      <button type="button" onClick={clickHandler}>
        Click me
      </button>
    </>
  );
}

export default Book;
