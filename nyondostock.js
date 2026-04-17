//  Part A - variable checking and type checking
            //      QUESTION ONE

const storeName = "NYONDO General Hardware LTD"; 

const minimumStockLevel = 50;

let isStoreOpen = true;

let currentManagerName 

let closedDepartments = null;
 
            //     QUESTION TWO
 console.log( "storeName is of type:" + typeof storeName);  
 
 console.log( "minumumStockLevel is of type:" + typeof minimumStockLevel);

 console.log( "isStoreOpen is of type:" + typeof isStoreOpen);

 console.log( "currentManagerName is of type:" + typeof currentManagerName);

 console.log( "closedDepartments is of type:" + typeof closedDepartments);

      //   QUESTION THREE
// I used const for the store name because it is fixed and won't change
// I used const because minimum stock level must be 50 according to the store rules
// I used let because the status of the store can change to either closed or open therefore its not static
// I used let because the current manager can be changed
// I used let because the list of closed departments can vary over time
            
      //   QUESTION FOUR
 let supplierInput = " john HARDWARE "; 
 
//  Removing the extra spaces
 let trimmedName = supplierInput.trim();

//  turning everything to lowercase
let supplierName = trimmedName.toLowerCase();


//  converting to sentence case and storing result in new variable
let cleanSupplierName =supplierName[0].toUpperCase()+ supplierName.slice(1,5)+ ""+ supplierName[5].toUpperCase() + supplierName.slice(6);
console.log(cleanSupplierName)

// using a template literal
console.log(`Supplier Name: ${cleanSupplierName}`);

// Part B - string manipulation and input validation
                  //  QUESTION 5
if (cleanSupplierName.length >= 2 && cleanSupplierName !== "") {
      console.log("Valid supplier name");
}else {
      console.log("Invalid supplier name");
}  

               // QUESTION 6// 
 //phone number validation
 let phoneNumber = "256765315038";
 console.log(Number(phoneNumber));
 if(phoneNumber.startsWith("07") && phoneNumber.length ===10|| phoneNumber.startsWith("256") && phoneNumber.length ===12){
      console.log("Valid Ugandan phone number")
 }else{
      console.log("Invalid phone number");
 }
      //  QUESTION 7
 let productDescription = " iron sheets - box of 20 " ;

 let formattedProductDescription = 
  productDescription
  .trim()
  .toUpperCase()
  .replace("-",":");
  console.log(formattedProductDescription);

      //     QUESTION 8
 const category = 'ROOFING';
 const itemId = 204;
 const branchCode = 'KLA';
//generate stock code
const stockItemCode = `NYD-${category}-${branchCode}-${itemId}`;
console.log( "Generated stockCode:" + stockItemCode); 

// Part C - conditional logic and stock arrays
      //  QUESTION 9
let userRole = 'Sales Attendant';
let quantityOrdered = 30;
let sellingPrice = '45000';
let costPriceUgx = 38_000;

// rule one
if(userRole === 'Sales Attendant'){
      console.log("Error: You do not have permission to register stock.");
}

// rule two
if (quantityOrdered >= 10){
      console.log("valid quantity")
}else {
      console.log("Error:the minimum order quantity for bulk items is 10");
}
// rule 3
if (Number(sellingPrice)<= costPriceUgx){
      console.log("Error: Selling price must be greater than cost price");
}else{
      console.log("Stock registration successful");
}

//   rules combined
if(userRole === 'Sales Attendant'){
      console.log("Error: You do not have permission to register stock.");
}else if (quantityOrdered < 10){
       console.log("Error: Quantity ordered must be 10 and above.");
 }else if (Number(sellingPrice)<= costPriceUgx){
         console.log("Error: Selling price must be greater than cost price.");
       }else{
       console.log("Stock registration successful!");
 }

      //      QUESTION 10
// combining rule 2 and 3
if (quantityOrdered >=10 && Number(sellingPrice) > costPriceUgx){
      console.log("Stock entry valid");
}else{
      console.log("Stock entry invalid");
}

           //     QUESTION 11
let hardwareStock = ['Iron Sheets','Cement Bags','Steel Rods','Paint (20L)','PVC Pipes'];
console.log(hardwareStock);
// adding
hardwareStock.push("Binding Wire");

// removing first item
hardwareStock.shift();

// checking
let hasCement = hardwareStock.includes("Cement Bags");
console.log("Does Cement Bags exist?",hasCement);

// final array and its length
console.log("Final hardwareStock:" ,hardwareStock);
console.log("Array length:", hardwareStock.length);

// second array and merge
let branchStock = ["Nails","Bolts"];
let allStock = hardwareStock.concat(branchStock);
console.log("All stock combined:",allStock);

// Part D functions,objects and loops
      //     QUESTION 12
function calculateSaleAmount(pricePerUnit,quantityInUnits){
      if(typeof pricePerUnit !=='number'|| pricePerUnit <0 ||typeof quantityInUnits !=='number' || quantityInUnits <0){
            return "Invalid input";
 }else{
      return pricePerUnit * quantityInUnits;
 }
}

            //     QUESTION 13
const validateNIN = (nin)=>{
      if (nin.length ===14 && nin!==""){
            return true;
}else {
      return false;
}
};

      //    QUESTION 14
 function getUserPermission(role){
      switch(role){
            case 'Store Manager': return "stock_and_pricing";
            case 'Sales Attendant': return "sales_and_reciepts";
            case 'Accounts/Admin': return "full_reports";
            default: return "unauthorised";
      }
 }


      // QUESTION 15
const createSaleRecord = (itemName,quantityInUnits,buyerContact,amountPaid)=>{
      return{
      recieptId:Math.floor(Math.random()*9000)+10000,
      itemName: itemName,
      quantityInUnits: quantityInUnits,
      buyerContact: buyerContact,
      amountPaid: amountPaid,
      saleDate: new Date(),
      isCredit: false
      };
};
// math.floor rounds off to the nearest whole number,math.random gives us a decimal between 0 and 1
//  calling function
let mySale = createSaleRecord("Cement Bags",4,"0765315038",120_000);

// adding branch property
mySale.branch ="Kampala Main";

// changing isCredit
mySale.isCredit = true;

// adding due date
mySale["dueDate"] = "2026-08-10";

console.log("Full sale record:" , mySale);

// logging all property names
console.log("Sale record properties:",Object.keys(mySale));  
     
            //QUESTION 16
// task 1
let weeklyDeposits =[200_000,300_000,150_000,100_000,250_000,350_000,400_000]; 
let totalSum = 0;
for(let i = 0; i <weeklyDeposits.length; i++){
      totalSum +=weeklyDeposits[i];
}  
let averageDeposit = totalSum/weeklyDeposits.length;

console.log(`Total Weekly Deposits: UGX${totalSum}`);
console.log(`Average daily deposit: UGX ${averageDeposit}`);

// task 2
let saleHistory =[
      createSaleRecord("Iron Sheets", 4,"0757124084", 40_000),
      createSaleRecord("Steel Rods",50,"0765315038",2_000_000),
      createSaleRecord("Cement", 10,"0757124085", 300_000),
      createSaleRecord("Nails", 4,"0755382179", 20_000),
      createSaleRecord("Paint", 5,"0757124084", 200_000),
]

// setting some to credit sales
saleHistory[3].isCredit = true;
saleHistory[2].isCredit = true;
saleHistory[4].isCredit = true;
console.log(saleHistory)     
     
let creditCount = 0;
for(let sale of saleHistory){
      if(sale.isCredit === false){
            continue;
      }
      creditCount ++;
}
console.log(`Total credit sales:${creditCount}`);     
      
// task 3
let inventory =[
      {itemName:"Nails",quantity: 10},
      {itemName:"Hammers",quantity: 0},
      {itemName:"Cement bags",quantity: 500},
      {itemName:"Drills",quantity: 50},

]
for(let i=0;i<inventory.length; i++){
      if(inventory[i].quantity ===0){
            console.log(`Alert: ${inventory[i].itemName} is out of stock`);
            break;
      }
}



// Part E high order functions,sets and maps
const  procurementRecord =[
     { 
      id: 1,
      supplierName: "Tororo cement",
      itemName: "Cement bags",
      quantityInUnits: 100,
      costInUgx: 2_000_000,
      deliveryDate: new Date ("2026-03-01")
     },
     { 
      id: 2,
      supplierName: "Uganda Baati",
      itemName: "Iron sheets",
      quantityInUnits: 80,
      costInUgx: 1_600_000,
      deliveryDate: new Date ("2026-03-06")
     },
     { 
      id: 3,
      supplierName: "Nice House of Plastics",
      itemName: "PVC pipes",
      quantityInUnits: 40,
      costInUgx: 600_000,
      deliveryDate: new Date ("2026-03-20")
     },
     { 
      id: 4,
      supplierName: "Sadolin",
      itemName: "Paint(20L)",
      quantityInUnits: 100,
      costInUgx: 1_500_000,
      deliveryDate: new Date ("2026-04-01")
     },
     { 
      id: 5,
      supplierName: "Kampala Steel Ltd",
      itemName: "Steel rods",
      quantityInUnits: 100,
      costInUgx: 5000_000,
      deliveryDate: new Date ("2026-04-09")
     },
     { 
      id: 6,
      supplierName: "Kampala Steel Ltd",
      itemName: "Binding wires",
      quantityInUnits: 120,
      costInUgx: 360_000,
      deliveryDate: new Date ("2026-04-09")
     },
]
console.log(procurementRecord)

      //     QUESTION 17
 const updatedRecords =procurementRecord.map(record =>({
      record,
      costPerUnit:record.costInUgx/record.quantityInUnits
 }));
 
console.log("Updated procurement records:" , updatedRecords);

      //  QUESTION 18
const bulkOrders = procurementRecord.filter(
      record => {record.quantityInUnits>=50;}
);
console.log("Bulk procurement orders:", bulkOrders);
console.log(`Number of bulk orders:${bulkOrders.length}`);

      //     QUESTION 19
// total quantity procured
 const totalQuantityProcured = 
      procurementRecord.reduce((total,record)=> { return total + record.quantityInUnits;},0);
      console.log(`Total quantity procured: ${totalQuantityProcured}`);

// total cost
const totalCost = 
  procurementRecord.reduce((total,record)=>{return total + record.costInUgx;},0);
 console.log(`Total cost of procurement :${totalCost}`);

      //   QUESTION 20
//     PART A
// unique suppliers
const getUniqueSuppliers =(records) => {
      const supplierNames = records.map(record => record.supplierName);

const uniqueSet = new Set(supplierNames);
 return[...uniqueSet];
};

console.log("Unique Suppliers:", getUniqueSuppliers(procurementRecord));

// authorized roles
const authorizedRoles = new Set(['Store manager','Accounts/Admin']);

const canRegisterStock =(role)=>{
      return authorizedRoles.has(role);
};

console.log("Is Store manager authorised?", canRegisterStock('Store manager'));

// PART B
//  price list
const nyondoPriceList = new Map();

// using .set
nyondoPriceList.set("Cement" , 35_000);
nyondoPriceList.set("Hammers" , 20_000);
nyondoPriceList.set("Nails" , 5_000);
nyondoPriceList.set("Steel rods" , 50_000);
nyondoPriceList.set("Vanish" , 40_000);

// function
const calculateSaleTotal = (itemName,quantityInUnits) =>{
      if (nyondoPriceList.has(itemName)){
            const price = nyondoPriceList.get(itemName);
            return price*quantityInUnits;}
            else{
                  return "item not found";
            }
 };

//  iterating over the map
nyondoPriceList.forEach((price,itemName) => {
      console.log(`The price of ${itemName} is UGX ${price}`);
});