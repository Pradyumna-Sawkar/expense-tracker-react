import { useState , useEffect} from 'react'
import './App.css'
import Summary from './components/Summary'
import ExpenseForm from './components/ExpenseForm'
import Filter from './components/Filter'
import ExpenseList from './components/ExpenseList'

function App() {
  const [transactions, setTransactions]= useState(()=>{
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];   //Json.parse for loading
});

  useEffect(()=>{
    localStorage.setItem("transactions",JSON.stringify(transactions));
  },[transactions]);  //JSON.stringify for saving 

  const [categoryFilter,setCategoryFilter] = useState("All");
  const [typeFilter,setTypeFilter] = useState("All");

  const addTransaction=(transactions)=>{
    setTransactions((prev)=>[...prev,transactions]);
  }

  const deleteTransaction=(id)=>{
    setTransactions((prev)=> prev.filter((t)=> t.id !== id));
  }

  const filteredTransactions = transactions.filter((t)=>{
    const categoryMatch= categoryFilter==="All" || t.category===categoryFilter;

    const typeMatch = typeFilter==="All" || t.type===typeFilter;

    return categoryMatch && typeMatch;
  })

  return (
    <>
        <div className='min-h-screen bg-gray-100 flex justify-center py-10'>
          <div className='w-full max-w-md px-4 space-y-6'>
                      <h1 className='font-bold text-4xl text-center my-3'>Expense Tracker</h1>
                      <Summary transactions={transactions}/>

                      <Filter categoryFilter={categoryFilter}
                        setCategoryFilter={setCategoryFilter}
                        typeFilter={typeFilter}
                        setTypeFilter={setTypeFilter}
                      />

                      <ExpenseList transactions={filteredTransactions}
                        onDeleteTransactions={deleteTransaction}
                      />

                      <ExpenseForm onAddTransaction={addTransaction}/>
          </div>
        </div>
    </>
  )
}

export default App
