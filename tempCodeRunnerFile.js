use("AIdb")
db.students.countDocuments({score: {$gte : 80}})