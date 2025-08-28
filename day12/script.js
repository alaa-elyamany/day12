const products = [
  { id: 1, name: "Laptop", price: 999.99, category: "Electronics", stock: 15 },
  {
    id: 2,
    name: "Smartphone",
    price: 699.99,
    category: "Electronics",
    stock: 30,
  },
  {
    id: 3,
    name: "Headphones",
    price: 149.99,
    category: "Electronics",
    stock: 50,
  },
  {
    id: 4,
    name: "Desk Chair",
    price: 199.99,
    category: "Furniture",
    stock: 10,
  },
  { id: 5, name: "Coffee Mug", price: 9.99, category: "Kitchen", stock: 100 },
];

const employees = [
  {
    id: 101,
    name: "John Doe",
    department: "IT",
    salary: 75000,
    skills: ["JavaScript", "Python", "SQL"],
  },
  {
    id: 102,
    name: "Jane Smith",
    department: "HR",
    salary: 65000,
    skills: ["Recruitment", "Training"],
  },
  {
    id: 103,
    name: "Mike Johnson",
    department: "IT",
    salary: 80000,
    skills: ["Java", "C++", "Cloud"],
  },
  {
    id: 104,
    name: "Sarah Williams",
    department: "Marketing",
    salary: 70000,
    skills: ["SEO", "Content", "Social"],
  },
];
function array_operation(){
 let original_array= [10,20,30,40,50];
let Original_array= [10,20,30,40,50];
original_array.push(60);
let original_arrayy=[10,20,30,40,50,60];
let pop_array=original_array.pop();
let doubled=[];
for(let i=0;i<original_array.length;i++){
    doubled.push(original_array[i]*2);
}
let num=[];
for(let i=0;i<original_array.length;i++){
    if(original_array[i]>25){
         num.push(original_array[i]);
    }
       
}
let sum=0;
for(let i=0;i<original_array.length;i++){
 sum+=original_array[i]
}
let average=sum/original_array.length;

    alert("---ARRAY OPERATIONS--- \n"+"Original array: ["+ Original_array+"] \n After push(60): ["+original_arrayy+"] \n After pop: ["+
      Original_array+"](removed "+pop_array+") \n Doubled values: ["+doubled+"] \n Numbers > 25: ["+num+"] \n Sum of numbers:"+sum+"\n Average:"
      +average
        )
}
function string_operation(){
   let original_text="The quick brown fox jumps over the lazy dog. \n JavaScript is awesome!";
   let upper_original_text=original_text.toUpperCase();
   let lower_original_text=original_text.toLowerCase();
   let index_original_text=original_text.indexOf("fox");
   let sup_original_text=original_text.substring(4,19);
   let Includes_original_text=original_text.includes("JavaScript");
   let slipt_original_text=original_text.split(" ");
   let replace_original_text=original_text.replace("fox","cat");
  alert("---STRING OPERATIONS---  \n Original text: '"+original_text+"'\n Uppercase: "+ upper_original_text+"\n lowercase: "
    +lower_original_text+" \n Index of 'fox': "+index_original_text
+"\n Includes'JavaScript'? "+Includes_original_text+" \n Substring(4,19): '"
+sup_original_text+"' \n Split by spaces: \n ["+slipt_original_text+"]  \nReplace'fox' with 'cat': "
+replace_original_text
  )
}
function object_operation(){
let  original_object={name:"Alice",age:30,address:{street:"123 Main St",city:"Techville"},hobbies:["reading","cooking"]}
let Original_object={name:"Alice",age:30,address:{street:"123 Main St",city:"Techville"},hobbies:["reading","cooking"]}
original_object.age=31
  alert("Original object: \n "+JSON.stringify(Original_object)+"\n Name: "+original_object.name+"\n City: "+original_object.address.city
+"\n After modifications: \n"+JSON.stringify(original_object)
)
}
function squares(num){
 return num*num;
}
function cube(number){
  return number*number*number
}
function doubledd(num){
return num*2;
}
function apply_operation(num,operation){
if(operation=="square")
  return num*num;
else if(operation=="cube")
  return num*num*num;
else if(operation=="double")
  return num*2;
else
  return "wrong operation"
}
function Function_operations(){
  let counter=[];
  for(let i=1;i<4;i++)
    counter.push(i)
  alert("---FUNCTION OPERATIONS--- \n square(5):"+squares(5)+"\n cube(3):"+cube(3)+"\n double(8): "+doubledd(8)+
  "\n apply operation(4,square): "+ apply_operation(4,"square")+"\n Counter:"+ counter)
}
function data_processing(){
  let total=0;
  let summation=0
  for(let i=0;i<products.length;i++){
    total+=(products[i].price*products[i].stock)
summation+=products[i].price
  }
  let agv=summation/products.length

let prod =products.filter(i => i.category=="Electronics");
let message_electro="";
prod.forEach(prod=>{
  message_electro+=prod.name+"\n"
})
let pro =products.filter(i => i.category=="Furniture");
let message_furnit="";
pro.forEach(pro=>{
  message_furnit+=pro.name+"\n"
})
let produ =products.filter(i => i.category=="Kitchen");
let message_kitchen="";
produ.forEach(produ=>{
  message_kitchen+=produ.name+"\n"
})

let skill=employees.filter(i=>i.skills);
let message_skills="";
skill.forEach(skill=>{
  message_skills+=skill.skills
})
  
  alert("---DATA PROCESSING--- \n Total products: "+products.length+"\n Total inventory value:$"+total+"\n Average price: $"+agv
    +"\n Products by category:{ \n Electronics:{ \n"+message_electro+"}\n Furniture:{ \n"+message_furnit+"}\n Kitchen:{ \n"+message_kitchen+"}\n All skills:"
    +message_skills
  )
}
function searching(){
  let letter=prompt("Enter a search term (product name,employee skill,etc")
  let result=products.filter(i=> i.category.includes(letter));
  let message="";
  result.forEach(result=>{
    message+="-"+ result.name+"("+result.category+"):"+result.price+"\n"
  })
  let result2=employees.filter(i=> i.name.includes(letter) ||i.skills.includes(letter));
  let message2="";
  result2.forEach(result2=>{
    message2+="-"+ result2.name+"("+result2.department+"):"+result2.skills+"\n"
  })
  alert("---SEARCH RESSULTS FOR '"+letter+"'--- \n Product("+result.length+"):\n"+message+" Employees("+result2.length+"):\n"+message2)
}
function sorting(){
 products.sort((a,b)=>b.price-a.price)
let apper="";
for(let i=0;i<products.length;i++){
  apper+= products[i].name+":"+ products[i].price +"\n";
}
employees.sort((a,b)=>a.name-b.name)
let apper_name="";
for(let i=0;i<employees.length;i++){
  apper_name+= employees[i].name+"\n";
}
employees.sort((a,b)=>b.salary-a.salary)
let apper_salary="";
for(let i=0;i<employees.length;i++){
  apper_salary+= employees[i].name+":"+employees[i].salary+"\n";
}
  alert("---SORT OPERATIONS--- \n Products by price(high to low): \n"+ apper+ "\n Employees by name:\n" +apper_name
    +"\n Employees by salary(high to low)then name:\n"+apper_salary
  )
}
function filting(){
let filt=  products.filter(i => i.price>100 && i.price<500)
let message_filer="";
filt.forEach(filt=>{
  message_filer+=filt.name+":"+filt.price+ "\n"
});
let filt_it=employees.filter(i=> i.department=="IT")
let message_fil_it="";
filt_it.forEach(filt_it=>{
  message_fil_it+=filt_it.name+":"+filt_it.skills +"\n"
})
let filt_stock=products.filter(i=> i.stock>20&&i.category=="Electronics")
let message_filt_stock="";
filt_stock.forEach(filt_stock=>{
  message_filt_stock+=filt_stock.name+":"+filt_stock.stock+" in stock \n"
} )
  alert("---FILTER OPERATIONS--- \n Products beyween $100 and $500:\n"+message_filer+"IT Department Employees: \n"
+message_fil_it+"High stock electrionics(stock>20):\n"+message_filt_stock
  )
}
function maths(){
  let num1= parseInt (prompt("Enter first number:"))
  let num2=parseInt (prompt("Enter second number:"))
  let min=Math.min(num1,num2)
  let max=Math.max(num1,num2)
let summation=num1+num2;
let sub=num1-num2
let mulip=num1*num2
let divide=num1/num2
let power=Math.pow(num1,num2)
let sqr_root=Math.sqrt(num1)
let random= Math.floor(Math.random()*(max -min + 1))+ min;
  alert("---MATH OPERATIONS--- \n"+num1+"+"+num2+"="+ summation +"\n"+num1+"-"+num2+"="+sub+"\n"+num1+"*"+num2+"="+mulip+"\n"+
    num1+"/"+num2+"="+divide+"\n"+num1+"^"+num2+"="+power+"\n Square root of "+num1+ ":"+sqr_root+"\n Random between"
    +num1+"and"+num2+":"+random+"\n"
  )
}
function datte(){
  let now =new Date();
  let year=now.getFullYear();
  let month=now.getMonth();
  let day=now.getDay();
  let hour=now.getHours();
  let minutes=now.getMinutes();
  let Christmas=new Date(year,11,25)
  if(now>Christmas){
    Christmas=new Date(year+1,11,25)
  }
  let different=Christmas-now;
  let different_days=Math.ceil(different/(1000*60*60*24))
  alert("---DATA OPERATIONS--- \n Current date/time:"+now+"\n Christmas this year:"+Christmas+"\n Days until Christmas:"+different_days
    +"\n Data components: \n - Year:"+year+"\n - Month:"+month+"\n - Day:"+day+"\n - Hours:"+hour+"\n - Minutes:"+minutes
  )
}
function Factorial(num){
  let result=1;
  for(let i=1;i<=num;i++){
   result*=i;
  }
}
  function fibonacci(num){
if(num<=0){
  return[];}
  if(num==1){
    return[0];}

    let seqnc=[0,1];
    for(let i=2;i<=num;i++){
      seqnc.push(seqnc[i-1]+seqnc[i-2])
    }
    return seqnc
  }
function multipy(num1,num2){
return num1*num2;

}  

function advanced(){

  alert("---ADVANCED FUNCTIONS--- \n Factorial of 5:"+Factorial(5)+"\n Fibonacci(10):"+fibonacci(10)+"\n Curring:multiply(2)(5)="+multipy(2,5)
 +"\n Double(7):"+doubledd(7))
}
function exit(){
  confirm("Are you sure you want to exit the application?")
  confirm("Thank you for using the JavaScript Operations App.Goodbye!")
}