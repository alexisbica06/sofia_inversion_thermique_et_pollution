var size = 0;
var placement = 'point';

var style_Stationsmtoofficielles1erdc_20 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("Tmin_01dec_C");
    var labelFont = "11.700000000000001px \'MS Shell Dlg 2\', sans-serif";
    var labelFill = "#000000";
    var bufferColor = "#ffffff";
    var bufferWidth = 3.0;
    var textAlign = 'left';
    var offsetX = 8;
    var offsetY = 3;
    var overflow = false;
    var repeat = 0;
    var placement = 'point';
    if (exp_label_Stationsmtoofficielles1erdc_20_eval_expression(context) !== null) {
        labelText = String(exp_label_Stationsmtoofficielles1erdc_20_eval_expression(context));
    }
    if (value >= -30.000000 && value <= -17.000000) {
            style = [ new ol.style.Style({
        image: new ol.style.Circle({radius: 8.4 + size,
            displacement: [0, 0], stroke: new ol.style.Stroke({color: 'rgba(34,34,34,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 2.28}), fill: new ol.style.Fill({color: 'rgba(129,15,124,1.0)'})}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })]
                    } else if (value >= -17.000000 && value <= -15.000000) {
            style = [ new ol.style.Style({
        image: new ol.style.Circle({radius: 8.4 + size,
            displacement: [0, 0], stroke: new ol.style.Stroke({color: 'rgba(34,34,34,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 2.28}), fill: new ol.style.Fill({color: 'rgba(136,86,167,1.0)'})}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })]
                    } else if (value >= -15.000000 && value <= -13.000000) {
            style = [ new ol.style.Style({
        image: new ol.style.Circle({radius: 8.4 + size,
            displacement: [0, 0], stroke: new ol.style.Stroke({color: 'rgba(34,34,34,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 2.28}), fill: new ol.style.Fill({color: 'rgba(140,150,198,1.0)'})}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })]
                    } else if (value >= -13.000000 && value <= -11.000000) {
            style = [ new ol.style.Style({
        image: new ol.style.Circle({radius: 8.4 + size,
            displacement: [0, 0], stroke: new ol.style.Stroke({color: 'rgba(34,34,34,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 2.28}), fill: new ol.style.Fill({color: 'rgba(158,188,218,1.0)'})}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })]
                    } else if (value >= -11.000000 && value <= -9.000000) {
            style = [ new ol.style.Style({
        image: new ol.style.Circle({radius: 8.4 + size,
            displacement: [0, 0], stroke: new ol.style.Stroke({color: 'rgba(34,34,34,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 2.28}), fill: new ol.style.Fill({color: 'rgba(191,211,230,1.0)'})}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })]
                    } else if (value >= -9.000000 && value <= -5.000000) {
            style = [ new ol.style.Style({
        image: new ol.style.Circle({radius: 8.4 + size,
            displacement: [0, 0], stroke: new ol.style.Stroke({color: 'rgba(34,34,34,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 2.28}), fill: new ol.style.Fill({color: 'rgba(237,248,251,1.0)'})}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })]
                    };

    return style;
};
