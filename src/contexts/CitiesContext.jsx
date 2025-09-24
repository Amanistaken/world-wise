import { createContext, useEffect, useState, useContext } from "react";

const URL = "http://localhost:1000";

const CitiesContext = createContext();

function CitiesProvider({ children }) {
  const [cities, setCities] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentCity, setCurrnetCity] = useState({});

  useEffect(() => {
    async function fetchCities() {
      try {
        setIsLoading(true);
        const res = await fetch(`${URL}/cities`);
        const data = await res.json();
        setCities(data);
      } catch {
        alert("there was an error");
      } finally {
        setIsLoading(false);
      }
    }
    fetchCities();
  }, []);

  async function getCity(id) {
    {
      try {
        setIsLoading(true);
        const res = await fetch(`${URL}/cities/${id}`);
        const data = await res.json();
        setCurrnetCity(data);
      } catch {
        alert("there was an error");
      } finally {
        setIsLoading(false);
      }
    }
  }

  async function createCity(newCity) {
    {
      try {
        setIsLoading(true);
        const res = await fetch(`${URL}/cities`, {
          method: "Post",
          body: JSON.stringify(newCity),
          headers: {
            "Content-type": "application/json",
          },
        });
        const data = await res.json();
        setCities((cities) => [...cities, data]);
        setCurrnetCity(data);
      } catch {
        alert("there was an error");
      } finally {
        setIsLoading(false);
      }
    }
  }

  async function deleteCity(id) {
    {
      try {
        setIsLoading(true);
        await fetch(`${URL}/cities/${id}`, {
          method: "DELETE",
        });

        setCities((cities) => cities.filter((city) => city.id !== id));
      } catch {
        alert("there was an error deleting city.");
      } finally {
        setIsLoading(false);
      }
    }
  }

  return (
    <CitiesContext.Provider
      value={{ cities, isLoading, currentCity, getCity, createCity, deleteCity}}
    >
      {children}
    </CitiesContext.Provider>
  );
}

// custom hook
function useCities() {
  const context = useContext(CitiesContext);
  if (context === undefined)
    throw new Error("useCities must be used within a CitiesProvider");
  return context;
}

export { CitiesProvider, useCities };
