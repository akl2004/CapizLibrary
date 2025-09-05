import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import AxiosInstance from "../../AxiosInstance";
import LoadingSpinner from "../../components/LoadingSpinner"; // ✅ import spinner

interface BookCopy {
  id: number;
  accession_number: string;
  barcode: string;
  status: string;
}

interface Book {
  id: number;
  title: string;
  authors: string[];
  editors?: string[];
  edition?: string;
  volume?: string;
  subjects?: string;
  isbn?: string;
  publication?: string;
  copyright?: string;
  call_number: string;
  number_of_pages?: number;
  includes_index?: boolean;
  includes_appendix?: boolean;
  includes_glossary?: boolean;
  includes_bibliographical_references?: boolean;
  copies: BookCopy[];
}

const BookDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await AxiosInstance.get(`/books/${id}`);
        setBook(response.data);
      } catch (error) {
        console.error("Error fetching book:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  // Use the universal spinner
 if (loading)
   return (
     <div className="center-page">
       <LoadingSpinner message="Loading book details..." />
     </div>
   );

 if (!book)
   return (
     <div className="center-page">
       <p className="text-gray-600 text-lg">Book not found</p>
     </div>
   );


  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Link to="/cataloging" className="text-blue-500 underline">
        ← Back to Catalog
      </Link>

      {/* Bibliographical Record */}
      <div className="bibliographical-record mt-6">
        <h1 className="text-xl font-semibold mb-4">Bibliographical Record</h1>
        <p>
          <strong>Title</strong> {book.title || "N/A"}
        </p>
        <p>
          <strong>Author(s)</strong> {book.authors?.join(", ") || "N/A"}
        </p>
        <p>
          <strong>Editor(s)</strong> {book.editors?.join(", ") || "N/A"}
        </p>
        <p>
          <strong>ISBN</strong> {book.isbn || "N/A"}
        </p>
        <p>
          <strong>Publisher</strong> {book.publication || "N/A"}
        </p>
        <p>
          <strong>Edition</strong> {book.edition || "N/A"}
        </p>
        <p>
          <strong>Volume</strong> {book.volume || "N/A"}
        </p>
        <p>
          <strong>Subject</strong> {book.subjects || "N/A"}
        </p>
        <p>
          <strong>Pages</strong> {book.number_of_pages || "N/A"}
        </p>
        <p>
          <strong>Description</strong>{" "}
          {[
            book.includes_index && "Includes index",
            book.includes_appendix && "Includes appendix",
            book.includes_glossary && "Includes glossary",
            book.includes_bibliographical_references &&
              "Includes bibliographical references",
          ]
            .filter(Boolean)
            .join(", ") || "N/A"}
        </p>
        <p>
          <strong>Copyright</strong> {book.copyright || "N/A"}
        </p>
      </div>

      {/* Copies Info */}
      <div className="copies-info mt-6">
        <h1 className="text-xl font-semibold mb-4">Copies Information</h1>
        {book.copies && book.copies.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Call No.</th>
                <th>Accession No.</th>
                <th>Barcode</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {book.copies.map((copy) => (
                <tr
                  key={copy.id}
                  onClick={() =>
                    navigate(`/cataloging/${book.id}/copies/${copy.id}`)
                  }
                  className="book-row"
                >
                  <td>{book.call_number || "N/A"}</td>
                  <td>{copy.accession_number}</td>
                  <td>{copy.barcode}</td>
                  <td>{copy.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No copies available</p>
        )}
      </div>
    </div>
  );
};

export default BookDetails;
