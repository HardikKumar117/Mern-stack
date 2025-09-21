async function fetchData() {
const data=await fetch("https://itunes.apple.com/search?entity");
const jsonData = await data.json();
// console.log(jsonData);
return jsonData;
}

const data1= fetchData();
console.log(typeof data1); 
const data= await fetchData()
const arr=data.results;
arr.map((item)=>{console.log(item.trackName)})
