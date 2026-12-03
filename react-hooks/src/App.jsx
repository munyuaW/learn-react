import FetchSWR from "./components/FetchSWR";
import LogInForm from "./components/LogInForm";
import PrimeNums from "./components/PrimeNums";
import ResponsiveComponent from "./components/ResponsiveComponent";
import SaveButton from "./components/SaveButton";
import ShoppingList from "./components/ShoppingList";
import StatusBar from "./components/StatusBar";
import Users from "./components/Users";

export default function App() {
  return (
    <div className="container">
      <h1>Custom Hooks</h1>

      <h2>1. useOnlineStatus</h2>
      <StatusBar />
      <SaveButton />
      <hr />

      <h2>2. useWindowSize</h2>
      <ResponsiveComponent />
      <hr />

      <h2>3. useForm</h2>
      <LogInForm />
      <hr />

      <h2>4. useFetch</h2>
      <Users />

      <h2>5. useFetchWithUseSWR</h2>
      <FetchSWR />

      <h2>6. useMemo & useCallback</h2>
      <ShoppingList />

      <h2>7. useMemo: Cache expensive computations</h2>
      <PrimeNums />
    </div>
  );
}
