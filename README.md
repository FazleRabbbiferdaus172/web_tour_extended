# Web Tours Extension

Extension of Web Tours that add functionality to add and execute asserts.

---

### Usage
1. Turn on debugging mode.
2. Navigate to Settings > Technical > User Interface > Tours.
3. Hit `Record` button.
4. You see a new `Assert` button on bottom left of the screen where tour record button are located.
5. Click on `Assert`button.
6. Choose from option and Add a value.
7. Click on anything on webpage that you want to assert against.
8. This will a new step of assert in tour.
9. Simply run the tour in testing mode.

you can also add the step programmatically by adding `assertEqual value_you_want`. Only assert option currently available are following.
- assertEqual
- assertLike
- assertGreater 
- assertLess


Future work
- support for random input