/*global QUnit*/

sap.ui.define([
	"com/flight/info/fioriui5demo/controller/Flight.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Flight Controller");

	QUnit.test("I should test the Flight controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
