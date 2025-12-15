MongoDB
1.insert

db.collection(name).insertOne({data})
db.collection(name).insertMany([{}, {}, {}])

2.Datatypes

->string
->integer
->double
->Boolean

*Use one value and send multile data like -> courses: ["Biology", "Chemistry", "Mathematics"]

3.Sort

->for sorting the data use this  -->db.collectionname.find().sort({name:1}) 
here 1 is the ascending order and -1 is the descending order.

4.limit

for this limit is to show the number of values in db when we send 1 to it it shows only ine data
db.collectionname.find().limit(1)

--> We can use both at a time find().sort() to know first and last and with only one or many values.