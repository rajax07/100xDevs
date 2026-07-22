//Enum (Enumerations)
enum Direction {
    Up, // 0 by default
    Down, // 1
    Left, // 2
    Right, // 3
    // you can explicitly gives other value as well.
    // Up = "up",
    // Down = "down",
    // Left = "left",
    // Right = "right"

    // And if you want value should start from 1 not 0.
    // Up = 1, 
}

function doSomething(keyPressed: Direction) {
        //do something.
        if(keyPressed == Direction.Up) {

        }

}
doSomething(Direction.Up);
doSomething(Direction.Down);
doSomething(Direction.Left);
doSomething(Direction.Right);
console.log(Direction.Up); // print 0
console.log(Direction.Down); // print 1




// Common use case in express
// const app = express();

// you can change single line of code in enum
// the standard status code the application return usally created in enum 
// enum ResponseStatus {
//     Success = 200,
//     NotFound = 404,
//     Error = 500
// }

// // app.get("/", (req, res) => {
//     if (!req.query.userId) {
//         res.status(ResponseStatus.Error).json({});
//         return;
//     }
//     // and so on...
//     res.status(ResponseStatus.Success).json({});
// });