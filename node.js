const { transcode } = require('buffer')
const { log } = require('console')
const fs=require('fs')
const path=require('path')
fs.writeFile('happy/ap.tx','uyrdfiusryo8ftresy8',(err)=>{
    if (err)throw err
})
// 1111111creating new file
// fs.writeFile(path.join(__dirname,'./new','app.txt'),'hkilhlk',(err)=>{
//     if(err) throw err
// })


fs.mkdir('you',{},(err)=>{

})
// 1111111create folder
// fs.mkdir(path.join(__dirname,'/api'),{},(err)=>{
//     if(err)throw err;
// })

// fs.mkdir(path.join(__dirname,'/api/api2/index.'),{},(err)=>{
//     if(err)throw err;
// })


// delete
// fs.rmdir(path.join(__dirname,'/api/api2/index.'),{recursive:true},(err)=>{
//     if(err)throw err;
// })
// moder methode
// fs.rm(path.join(__dirname,''), {}, (err) => {
//   if (err) throw err;
//   console.log('Folder deleted!');
// });

// fs.rm('you',{recursive:true},(err)=>{

// })
 


// avoid overwrite
// fs.appendFile(path.join(__dirname,'./new','app.txt'),'hkilhlk',(err)=>{
//     if(err) throw err
// })



// 22222222readfile
// fs.readFile(path.join(__dirname,'/new','app.txt'),'utf-8',(err,data)=>{
// if(err)throw err;
// console.log(data);

// })



// fs.readFile('you/app.txt', 'utf-8', (err, data) => {
//   if (err) throw err;
//   console.log(data);
// });



// //33333333AppendFile
// fs.appendFile(path.join())



// fs.readFile() / fs.readFileSync(): Reads the entire content of a file.
// fs.writeFile() / fs.writeFileSync(): Writes data to a file, creating it if it doesn't exist or overwriting it if it does.
// fs.appendFile() / fs.appendFileSync(): Appends data to an existing file or creates a new one if it doesn't exist.
// fs.unlink() / fs.unlinkSync(): Deletes a file.
// fs.rename() / fs.renameSync(): Renames a file or directory.
// fs.copyFile() / fs.copyFileSync(): Copies a file.


fs.rename('happy/ap.tx','happy/app.tx',(err)=>{
  
})


//PATH



// Joins multiple path segments into one.
// const filePath = path.join(__dirname, "folder", "file.txt");
// console.log(filePath);
// Example output: C:\project\folder\file.txt
// console.log(path.join('folder', 'sub', 'file.txt'));
// // 👉 'folder/sub/file.txt'

// console.log(path.join('/home', 'user', 'docs'));
// // 👉 '/home/user/docs'

// console.log(path.join('/home', '../docs', 'file.txt'));
// // 👉 '/docs/file.txt'   (because `..` goes up one level)







// Builds an absolute path.
// const absPath = path.resolve("folder", "file.txt");
// console.log(absPath);
// Example output: C:\Users\YourName\project\folder\file.txt
// const path = require('path');

// console.log(path.resolve('folder', 'sub', 'file.txt'));
// // 👉 'E:/your-project/folder/sub/file.txt' (absolute path based on cwd)

// console.log(path.resolve('/home', 'user', 'docs'));
// // 👉 '/home/user/docs'  (already absolute)

// console.log(path.resolve('..', 'docs', 'file.txt'));
// // 👉 'E:/docs/file.txt' (resolves relative to cwd)






// Gives the file name.
// console.log(path.basename("/user/local/app.txt"));  
// Output: app.txt


// Gives the folder name (directory path).
// console.log(path.dirname("/user/local/app.txt"));
// Output: /user/local


// Gives the file extension.
// console.log(path.extname("app.txt"));
// Output: .txt


// Special Node.js variables:
// console.log(__dirname);   // Current directory of this file
// console.log(__filename);  // Full path of this file












// array methode 


// rest operator
// let array=[2,3,4,5,5]
// const [q,b,c,...rest]=array
// console.log(q,b,c); out 2/3/4
// console.log(rest);out [5,5]
// console.log(array);out [2,3,4,5,5]


// in object
const user = { id: 1, name: "Govind", age: 25, city: "Kochi" };
// must use key value
// const { id, name, ...details } = user;

// console.log(id);      // 👉 1
// console.log(name);    // 👉 Govind
// console.log(details); // 👉 { age: 25, city: "Kochi" }



// reduce
// const numbers = [1, 2, 3, 4, 5];

// // Sum all numbers
// const sum = numbers.reduce((acc, curr) => acc + curr, 0);

// console.log(sum); // 👉 15



// map
// const numbers = [1, 2, 3, 4, 5];

// // Multiply each number by 2
// const doubled = numbers.map(n => n * 2);

// console.log(doubled); // 👉 [2, 4, 6, 8, 10]



// filter
// const numbers = [1, 2, 3, 4, 5, 6];

// // Get even numbers
// const evens = numbers.filter(n => n % 2 === 0);

// console.log(evens); // 👉 [2, 4, 6]
