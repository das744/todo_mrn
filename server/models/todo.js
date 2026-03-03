
const mongoose = require('mongoose')

const TodoSchema = new mongoose.Schema({

    text:{
        type:  String,
        trim: true

    },

})
const ToDoModel = mongoose.model('todo', TodoSchema);
module.exports = ToDoModel;

// or modele.exports = mongoose.model("todo", TodoSchema )
