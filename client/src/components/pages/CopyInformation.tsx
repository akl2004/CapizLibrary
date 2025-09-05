import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import AxiosInstance from "../../AxiosInstance";
import LoadingSpinner from "../../components/LoadingSpinner";

interface BookCopy {
  id: number;
  accession_number: string;
  barcode: string;
  status: string;
}

interface Book {
  id: number;
  title: string;
  call_number: string;
  copies: BookCopy[];
}

const CopyInformation: React.FC = () => {
  const { id, copyId } = useParams<{ id: string; copyId: string }>();
  const [copy, setCopy] = useState<BookCopy | null>(null);
  const [callNumber, setCallNumber] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookAndCopy = async () => {
      try {
        const response = await AxiosInstance.get(`/books/${id}`);
        const book: Book = response.data;

        setCallNumber(book.call_number);

        // find the copy inside book.copies
        const foundCopy = book.copies.find((c) => c.id === Number(copyId));
        setCopy(foundCopy || null);
      } catch (error) {
        console.error("Error fetching book or copy:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookAndCopy();
  }, [id, copyId]);

  if (loading)
    return (
      <div className="center-page">
        <LoadingSpinner message="Loading copy details..." />
      </div>
    );

  if (!copy)
    return (
      <div className="center-page">
        <p className="text-gray-600 text-lg">Copy not found</p>
      </div>
    );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Link to={`/cataloging/${id}`} className="text-blue-500 underline">
        ← Back to Book Details
      </Link>

      <div className="copies-info mt-4">
        <h1 className="text-xl font-semibold mb-4">Copy Information</h1>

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
            <tr className="book-row">
              <td>{callNumber || "N/A"}</td>
              <td>{copy.accession_number}</td>
              <td>{copy.barcode}</td>
              <td>{copy.status}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CopyInformation;
