async function main() {
  const response = await fetch("http://localhost:3000?name=John"); //server is running on my own computer and ?name= is the query parameter

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  const result: { message: string } = await response.json();
  console.log(result.message);
}

main().catch(console.error); //prints error if request fails