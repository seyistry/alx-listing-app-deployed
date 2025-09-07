import { PROPERTYLISTINGSAMPLEProps } from "../interfaces";
import type { NextPage } from "next";
import PropertyCard from "@/components/common/PropertyCard";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

const Home: NextPage = () => {
  const [properties, setProperties] = useState<PROPERTYLISTINGSAMPLEProps[]>(
    []
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await axios.get("/api/properties");
        setProperties(response.data);
      } catch (error) {
        console.error("Error fetching properties:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      {properties.map((property) => (
        <Link href={`/property/${property.id}`} key={property.id}>
          <PropertyCard property={property} key={property.id} />
        </Link>
      ))}
    </div>
  );
};
export default Home;
