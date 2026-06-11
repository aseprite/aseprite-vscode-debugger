local integer = 5
local floating_point = 3.3333
local boolean = true
local simple_table = {"first", "second"}
local complex_table = {"this is a table", true, key = true, inside_table = { one = true, two = { another_one = "three" } } }
local table_in_table = { hello = { "i am in a table in a table", "hello" } }
table_in_table.world = table_in_table.hello
table_in_table.hello.world = table_in_table.world
local unorthodox_keys = { [true] = "interesting", [false] = "yeah", [3.3333] = "oh ok", [function() end] = "why not" }
local aseprite_object = Rectangle { x = 1, y = 2, w = 4, h = 5 }

AGlobal = "true"

dofile("./debugger_testing_2.lua")

print("Variables!")

local function stackTrace()
    local one = 1
    local localFunction = function ()
        local two = 2
        (function ()
            GlobalInHere = function() print("Global") end
            GlobalFunctionFromDoFile()
        end)()
    end
    localFunction()
end
stackTrace()