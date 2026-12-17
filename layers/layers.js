var wms_layers = [];


        var lyr_FonddecarteESRITopo_0 = new ol.layer.Tile({
            'title': 'Fond de carte ESRI Topo',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_StationsdemesuredelairEEA_1 = new ol.format.GeoJSON();
var features_StationsdemesuredelairEEA_1 = format_StationsdemesuredelairEEA_1.readFeatures(json_StationsdemesuredelairEEA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_StationsdemesuredelairEEA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_StationsdemesuredelairEEA_1.addFeatures(features_StationsdemesuredelairEEA_1);
var lyr_StationsdemesuredelairEEA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_StationsdemesuredelairEEA_1, 
                style: style_StationsdemesuredelairEEA_1,
                popuplayertitle: 'Stations de mesure de l\'air (EEA)',
                interactive: true,
                title: '<img src="styles/legend/StationsdemesuredelairEEA_1.png" /> Stations de mesure de l\'air (EEA)'
            });
var lyr_DiffrencePM10capteurscitoyens2dcmoins1erdcbrimgsrclegendleg_dd7d62png_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Différence PM10 (capteurs citoyens) : 2 déc. moins 1er déc.<br />\
    <img src="styles/legend/DiffrencePM10capteurscitoyens2dcmoins1erdcbrimgsrclegendleg_dd7d62png_2_0.png" /> baisse de plus de 5 µg/m³<br />\
    <img src="styles/legend/DiffrencePM10capteurscitoyens2dcmoins1erdcbrimgsrclegendleg_dd7d62png_2_1.png" /> baisse de 2 à 5 µg/m³<br />\
    <img src="styles/legend/DiffrencePM10capteurscitoyens2dcmoins1erdcbrimgsrclegendleg_dd7d62png_2_2.png" /> stable (-2 à +2 µg/m³)<br />\
    <img src="styles/legend/DiffrencePM10capteurscitoyens2dcmoins1erdcbrimgsrclegendleg_dd7d62png_2_3.png" /> hausse de 2 à 5 µg/m³<br />\
    <img src="styles/legend/DiffrencePM10capteurscitoyens2dcmoins1erdcbrimgsrclegendleg_dd7d62png_2_4.png" /> hausse de 5 à 10 µg/m³<br />\
    <img src="styles/legend/DiffrencePM10capteurscitoyens2dcmoins1erdcbrimgsrclegendleg_dd7d62png_2_5.png" /> hausse de 10 à 20 µg/m³<br />\
    <img src="styles/legend/DiffrencePM10capteurscitoyens2dcmoins1erdcbrimgsrclegendleg_dd7d62png_2_6.png" /> hausse de plus de 20 µg/m³<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/DiffrencePM10capteurscitoyens2dcmoins1erdcbrimgsrclegendleg_dd7d62png_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2546913.357005, 5222096.067788, 2654839.141648, 5303262.768000]
        })
    });
var lyr_PM108h2dccapteurscitoyensbrimgsrclegendleg_11ac51png_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'PM10 à 8 h, 2 déc. (capteurs citoyens)<br />\
    <img src="styles/legend/PM108h2dccapteurscitoyensbrimgsrclegendleg_11ac51png_3_0.png" /> 0 à 10 µg/m³<br />\
    <img src="styles/legend/PM108h2dccapteurscitoyensbrimgsrclegendleg_11ac51png_3_1.png" /> 10 à 20 µg/m³<br />\
    <img src="styles/legend/PM108h2dccapteurscitoyensbrimgsrclegendleg_11ac51png_3_2.png" /> 20 à 30 µg/m³<br />\
    <img src="styles/legend/PM108h2dccapteurscitoyensbrimgsrclegendleg_11ac51png_3_3.png" /> 30 à 40 µg/m³<br />\
    <img src="styles/legend/PM108h2dccapteurscitoyensbrimgsrclegendleg_11ac51png_3_4.png" /> 40 à 50 µg/m³<br />\
    <img src="styles/legend/PM108h2dccapteurscitoyensbrimgsrclegendleg_11ac51png_3_5.png" /> > 50 µg/m³<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/PM108h2dccapteurscitoyensbrimgsrclegendleg_11ac51png_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2546913.357005, 5222096.067788, 2654839.141648, 5303262.768000]
        })
    });
var lyr_PM108h1erdccapteurscitoyensbrimgsrclegendleg_11ac51png_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'PM10 à 8 h, 1er déc. (capteurs citoyens)<br />\
    <img src="styles/legend/PM108h1erdccapteurscitoyensbrimgsrclegendleg_11ac51png_4_0.png" /> 0 à 10 µg/m³<br />\
    <img src="styles/legend/PM108h1erdccapteurscitoyensbrimgsrclegendleg_11ac51png_4_1.png" /> 10 à 20 µg/m³<br />\
    <img src="styles/legend/PM108h1erdccapteurscitoyensbrimgsrclegendleg_11ac51png_4_2.png" /> 20 à 30 µg/m³<br />\
    <img src="styles/legend/PM108h1erdccapteurscitoyensbrimgsrclegendleg_11ac51png_4_3.png" /> 30 à 40 µg/m³<br />\
    <img src="styles/legend/PM108h1erdccapteurscitoyensbrimgsrclegendleg_11ac51png_4_4.png" /> 40 à 50 µg/m³<br />\
    <img src="styles/legend/PM108h1erdccapteurscitoyensbrimgsrclegendleg_11ac51png_4_5.png" /> > 50 µg/m³<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/PM108h1erdccapteurscitoyensbrimgsrclegendleg_11ac51png_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2546913.357005, 5222096.067788, 2654839.141648, 5303262.768000]
        })
    });
var lyr_DiffrencePM252dcmoins1erdcbrimgsrclegendleg_dd7d62png_5 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Différence PM2,5 : 2 déc. moins 1er déc.<br />\
    <img src="styles/legend/DiffrencePM252dcmoins1erdcbrimgsrclegendleg_dd7d62png_5_0.png" /> baisse de plus de 5 µg/m³<br />\
    <img src="styles/legend/DiffrencePM252dcmoins1erdcbrimgsrclegendleg_dd7d62png_5_1.png" /> baisse de 2 à 5 µg/m³<br />\
    <img src="styles/legend/DiffrencePM252dcmoins1erdcbrimgsrclegendleg_dd7d62png_5_2.png" /> stable (-2 à +2 µg/m³)<br />\
    <img src="styles/legend/DiffrencePM252dcmoins1erdcbrimgsrclegendleg_dd7d62png_5_3.png" /> hausse de 2 à 5 µg/m³<br />\
    <img src="styles/legend/DiffrencePM252dcmoins1erdcbrimgsrclegendleg_dd7d62png_5_4.png" /> hausse de 5 à 10 µg/m³<br />\
    <img src="styles/legend/DiffrencePM252dcmoins1erdcbrimgsrclegendleg_dd7d62png_5_5.png" /> hausse de 10 à 20 µg/m³<br />\
    <img src="styles/legend/DiffrencePM252dcmoins1erdcbrimgsrclegendleg_dd7d62png_5_6.png" /> hausse de plus de 20 µg/m³<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/DiffrencePM252dcmoins1erdcbrimgsrclegendleg_dd7d62png_5.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2546913.357005, 5222096.067788, 2654839.141648, 5303262.768000]
        })
    });
var lyr_PM258h2dccapteurscitoyensbrimgsrclegendleg_be10d2png_6 = new ol.layer.Image({
        opacity: 1,
        
    title: 'PM2,5 à 8 h, 2 déc. (capteurs citoyens)<br />\
    <img src="styles/legend/PM258h2dccapteurscitoyensbrimgsrclegendleg_be10d2png_6_0.png" /> 0 à 5 µg/m³<br />\
    <img src="styles/legend/PM258h2dccapteurscitoyensbrimgsrclegendleg_be10d2png_6_1.png" /> 5 à 15 µg/m³<br />\
    <img src="styles/legend/PM258h2dccapteurscitoyensbrimgsrclegendleg_be10d2png_6_2.png" /> 15 à 25 µg/m³<br />\
    <img src="styles/legend/PM258h2dccapteurscitoyensbrimgsrclegendleg_be10d2png_6_3.png" /> 25 à 50 µg/m³<br />\
    <img src="styles/legend/PM258h2dccapteurscitoyensbrimgsrclegendleg_be10d2png_6_4.png" /> plus de 50 µg/m³<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/PM258h2dccapteurscitoyensbrimgsrclegendleg_be10d2png_6.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2546913.357005, 5222096.067788, 2654839.141648, 5303262.768000]
        })
    });
var lyr_PM258h1erdccapteurscitoyensbrimgsrclegendleg_be10d2png_7 = new ol.layer.Image({
        opacity: 1,
        
    title: 'PM2,5 à 8 h, 1er déc. (capteurs citoyens)<br />\
    <img src="styles/legend/PM258h1erdccapteurscitoyensbrimgsrclegendleg_be10d2png_7_0.png" /> 0 à 5 µg/m³<br />\
    <img src="styles/legend/PM258h1erdccapteurscitoyensbrimgsrclegendleg_be10d2png_7_1.png" /> 5 à 15 µg/m³<br />\
    <img src="styles/legend/PM258h1erdccapteurscitoyensbrimgsrclegendleg_be10d2png_7_2.png" /> 15 à 25 µg/m³<br />\
    <img src="styles/legend/PM258h1erdccapteurscitoyensbrimgsrclegendleg_be10d2png_7_3.png" /> 25 à 50 µg/m³<br />\
    <img src="styles/legend/PM258h1erdccapteurscitoyensbrimgsrclegendleg_be10d2png_7_4.png" /> plus de 50 µg/m³<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/PM258h1erdccapteurscitoyensbrimgsrclegendleg_be10d2png_7.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2546913.357005, 5222096.067788, 2654839.141648, 5303262.768000]
        })
    });
var lyr_BenzneC6H68h2dcbrimgsrclegendleg_26cf2epng_8 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Benzène (C6H6) à 8 h, 2 déc.<br />\
    <img src="styles/legend/BenzneC6H68h2dcbrimgsrclegendleg_26cf2epng_8_0.png" /> 0 à 0.5 µg/m³<br />\
    <img src="styles/legend/BenzneC6H68h2dcbrimgsrclegendleg_26cf2epng_8_1.png" /> 0.5 à 1 µg/m³<br />\
    <img src="styles/legend/BenzneC6H68h2dcbrimgsrclegendleg_26cf2epng_8_2.png" /> 1 à 2 µg/m³<br />\
    <img src="styles/legend/BenzneC6H68h2dcbrimgsrclegendleg_26cf2epng_8_3.png" /> 2 à 3 µg/m³<br />\
    <img src="styles/legend/BenzneC6H68h2dcbrimgsrclegendleg_26cf2epng_8_4.png" /> 3 à 4 µg/m³<br />\
    <img src="styles/legend/BenzneC6H68h2dcbrimgsrclegendleg_26cf2epng_8_5.png" /> > 4 µg/m³<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/BenzneC6H68h2dcbrimgsrclegendleg_26cf2epng_8.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2585883.823697, 5255409.236170, 2609148.973529, 5267896.993790]
        })
    });
var lyr_BenzneC6H68h1erdcbrimgsrclegendleg_26cf2epng_9 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Benzène (C6H6) à 8 h, 1er déc.<br />\
    <img src="styles/legend/BenzneC6H68h1erdcbrimgsrclegendleg_26cf2epng_9_0.png" /> 0 à 0.5 µg/m³<br />\
    <img src="styles/legend/BenzneC6H68h1erdcbrimgsrclegendleg_26cf2epng_9_1.png" /> 0.5 à 1 µg/m³<br />\
    <img src="styles/legend/BenzneC6H68h1erdcbrimgsrclegendleg_26cf2epng_9_2.png" /> 1 à 2 µg/m³<br />\
    <img src="styles/legend/BenzneC6H68h1erdcbrimgsrclegendleg_26cf2epng_9_3.png" /> 2 à 3 µg/m³<br />\
    <img src="styles/legend/BenzneC6H68h1erdcbrimgsrclegendleg_26cf2epng_9_4.png" /> 3 à 4 µg/m³<br />\
    <img src="styles/legend/BenzneC6H68h1erdcbrimgsrclegendleg_26cf2epng_9_5.png" /> > 4 µg/m³<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/BenzneC6H68h1erdcbrimgsrclegendleg_26cf2epng_9.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2585883.823697, 5255409.236170, 2609148.973529, 5267896.993790]
        })
    });
var lyr_PM108h2dcstationsofficiellesbrimgsrclegendleg_11ac51png_10 = new ol.layer.Image({
        opacity: 1,
        
    title: 'PM10 à 8 h, 2 déc. (stations officielles)<br />\
    <img src="styles/legend/PM108h2dcstationsofficiellesbrimgsrclegendleg_11ac51png_10_0.png" /> 0 à 10 µg/m³<br />\
    <img src="styles/legend/PM108h2dcstationsofficiellesbrimgsrclegendleg_11ac51png_10_1.png" /> 10 à 20 µg/m³<br />\
    <img src="styles/legend/PM108h2dcstationsofficiellesbrimgsrclegendleg_11ac51png_10_2.png" /> 20 à 30 µg/m³<br />\
    <img src="styles/legend/PM108h2dcstationsofficiellesbrimgsrclegendleg_11ac51png_10_3.png" /> 30 à 40 µg/m³<br />\
    <img src="styles/legend/PM108h2dcstationsofficiellesbrimgsrclegendleg_11ac51png_10_4.png" /> 40 à 50 µg/m³<br />\
    <img src="styles/legend/PM108h2dcstationsofficiellesbrimgsrclegendleg_11ac51png_10_5.png" /> > 50 µg/m³<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/PM108h2dcstationsofficiellesbrimgsrclegendleg_11ac51png_10.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2585926.758920, 5257042.919831, 2609372.833145, 5275670.816381]
        })
    });
var lyr_PM108h1erdcstationsofficiellesbrimgsrclegendleg_11ac51png_11 = new ol.layer.Image({
        opacity: 1,
        
    title: 'PM10 à 8 h, 1er déc. (stations officielles)<br />\
    <img src="styles/legend/PM108h1erdcstationsofficiellesbrimgsrclegendleg_11ac51png_11_0.png" /> 0 à 10 µg/m³<br />\
    <img src="styles/legend/PM108h1erdcstationsofficiellesbrimgsrclegendleg_11ac51png_11_1.png" /> 10 à 20 µg/m³<br />\
    <img src="styles/legend/PM108h1erdcstationsofficiellesbrimgsrclegendleg_11ac51png_11_2.png" /> 20 à 30 µg/m³<br />\
    <img src="styles/legend/PM108h1erdcstationsofficiellesbrimgsrclegendleg_11ac51png_11_3.png" /> 30 à 40 µg/m³<br />\
    <img src="styles/legend/PM108h1erdcstationsofficiellesbrimgsrclegendleg_11ac51png_11_4.png" /> 40 à 50 µg/m³<br />\
    <img src="styles/legend/PM108h1erdcstationsofficiellesbrimgsrclegendleg_11ac51png_11_5.png" /> > 50 µg/m³<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/PM108h1erdcstationsofficiellesbrimgsrclegendleg_11ac51png_11.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2585883.823697, 5255409.236170, 2609372.833145, 5275670.816381]
        })
    });
var lyr_OzoneO38h2dcbrimgsrclegendleg_8a9ff3png_12 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Ozone (O3) à 8 h, 2 déc.<br />\
    <img src="styles/legend/OzoneO38h2dcbrimgsrclegendleg_8a9ff3png_12_0.png" /> 0 à 20 µg/m³<br />\
    <img src="styles/legend/OzoneO38h2dcbrimgsrclegendleg_8a9ff3png_12_1.png" /> 20 à 40 µg/m³<br />\
    <img src="styles/legend/OzoneO38h2dcbrimgsrclegendleg_8a9ff3png_12_2.png" /> 40 à 60 µg/m³<br />\
    <img src="styles/legend/OzoneO38h2dcbrimgsrclegendleg_8a9ff3png_12_3.png" /> 60 à 80 µg/m³<br />\
    <img src="styles/legend/OzoneO38h2dcbrimgsrclegendleg_8a9ff3png_12_4.png" /> 80 à 100 µg/m³<br />\
    <img src="styles/legend/OzoneO38h2dcbrimgsrclegendleg_8a9ff3png_12_5.png" /> > 100 µg/m³<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/OzoneO38h2dcbrimgsrclegendleg_8a9ff3png_12.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2583221.290974, 5252142.707903, 2609372.833145, 5275739.121804]
        })
    });
var lyr_OzoneO38h1erdcbrimgsrclegendleg_8a9ff3png_13 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Ozone (O3) à 8 h, 1er déc.<br />\
    <img src="styles/legend/OzoneO38h1erdcbrimgsrclegendleg_8a9ff3png_13_0.png" /> 0 à 20 µg/m³<br />\
    <img src="styles/legend/OzoneO38h1erdcbrimgsrclegendleg_8a9ff3png_13_1.png" /> 20 à 40 µg/m³<br />\
    <img src="styles/legend/OzoneO38h1erdcbrimgsrclegendleg_8a9ff3png_13_2.png" /> 40 à 60 µg/m³<br />\
    <img src="styles/legend/OzoneO38h1erdcbrimgsrclegendleg_8a9ff3png_13_3.png" /> 60 à 80 µg/m³<br />\
    <img src="styles/legend/OzoneO38h1erdcbrimgsrclegendleg_8a9ff3png_13_4.png" /> 80 à 100 µg/m³<br />\
    <img src="styles/legend/OzoneO38h1erdcbrimgsrclegendleg_8a9ff3png_13_5.png" /> > 100 µg/m³<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/OzoneO38h1erdcbrimgsrclegendleg_8a9ff3png_13.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2583221.290974, 5252142.707903, 2609372.833145, 5275739.121804]
        })
    });
var lyr_NO28h2dcbrimgsrclegendleg_317c92png_14 = new ol.layer.Image({
        opacity: 1,
        
    title: 'NO2 à 8 h, 2 déc.<br />\
    <img src="styles/legend/NO28h2dcbrimgsrclegendleg_317c92png_14_0.png" /> 0 à 10 µg/m³<br />\
    <img src="styles/legend/NO28h2dcbrimgsrclegendleg_317c92png_14_1.png" /> 10 à 20 µg/m³<br />\
    <img src="styles/legend/NO28h2dcbrimgsrclegendleg_317c92png_14_2.png" /> 20 à 40 µg/m³<br />\
    <img src="styles/legend/NO28h2dcbrimgsrclegendleg_317c92png_14_3.png" /> 40 à 60 µg/m³<br />\
    <img src="styles/legend/NO28h2dcbrimgsrclegendleg_317c92png_14_4.png" /> 60 à 80 µg/m³<br />\
    <img src="styles/legend/NO28h2dcbrimgsrclegendleg_317c92png_14_5.png" /> > 80 µg/m³<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/NO28h2dcbrimgsrclegendleg_317c92png_14.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2583221.290974, 5252142.707903, 2609372.833145, 5275739.121804]
        })
    });
var lyr_NO28h1erdcbrimgsrclegendleg_317c92png_15 = new ol.layer.Image({
        opacity: 1,
        
    title: 'NO2 à 8 h, 1er déc.<br />\
    <img src="styles/legend/NO28h1erdcbrimgsrclegendleg_317c92png_15_0.png" /> 0 à 10 µg/m³<br />\
    <img src="styles/legend/NO28h1erdcbrimgsrclegendleg_317c92png_15_1.png" /> 10 à 20 µg/m³<br />\
    <img src="styles/legend/NO28h1erdcbrimgsrclegendleg_317c92png_15_2.png" /> 20 à 40 µg/m³<br />\
    <img src="styles/legend/NO28h1erdcbrimgsrclegendleg_317c92png_15_3.png" /> 40 à 60 µg/m³<br />\
    <img src="styles/legend/NO28h1erdcbrimgsrclegendleg_317c92png_15_4.png" /> 60 à 80 µg/m³<br />\
    <img src="styles/legend/NO28h1erdcbrimgsrclegendleg_317c92png_15_5.png" /> > 80 µg/m³<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/NO28h1erdcbrimgsrclegendleg_317c92png_15.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2583221.290974, 5252142.707903, 2609372.833145, 5275739.121804]
        })
    });
var format_Stationsmtoofficielles2dc_16 = new ol.format.GeoJSON();
var features_Stationsmtoofficielles2dc_16 = format_Stationsmtoofficielles2dc_16.readFeatures(json_Stationsmtoofficielles2dc_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Stationsmtoofficielles2dc_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Stationsmtoofficielles2dc_16.addFeatures(features_Stationsmtoofficielles2dc_16);
var lyr_Stationsmtoofficielles2dc_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Stationsmtoofficielles2dc_16, 
                style: style_Stationsmtoofficielles2dc_16,
                popuplayertitle: 'Stations météo officielles, 2 déc.',
                interactive: true,
    title: 'Stations météo officielles, 2 déc.<br />\
    <img src="styles/legend/Stationsmtoofficielles2dc_16_0.png" /> -19 à -17 °C<br />\
    <img src="styles/legend/Stationsmtoofficielles2dc_16_1.png" /> -17 à -15 °C<br />\
    <img src="styles/legend/Stationsmtoofficielles2dc_16_2.png" /> -15 à -13 °C<br />\
    <img src="styles/legend/Stationsmtoofficielles2dc_16_3.png" /> -13 à -11 °C<br />\
    <img src="styles/legend/Stationsmtoofficielles2dc_16_4.png" /> -11 à -9 °C<br />\
    <img src="styles/legend/Stationsmtoofficielles2dc_16_5.png" /> -9 à -7 °C<br />' });
var lyr_Tempratureminimale2dcforteinversionbrimgsrclegendleg_082be8png_17 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Température minimale 2 déc. (forte inversion)<br />\
    <img src="styles/legend/Tempratureminimale2dcforteinversionbrimgsrclegendleg_082be8png_17_0.png" /> -19 à -17 °C<br />\
    <img src="styles/legend/Tempratureminimale2dcforteinversionbrimgsrclegendleg_082be8png_17_1.png" /> -17 à -15 °C<br />\
    <img src="styles/legend/Tempratureminimale2dcforteinversionbrimgsrclegendleg_082be8png_17_2.png" /> -15 à -13 °C<br />\
    <img src="styles/legend/Tempratureminimale2dcforteinversionbrimgsrclegendleg_082be8png_17_3.png" /> -13 à -11 °C<br />\
    <img src="styles/legend/Tempratureminimale2dcforteinversionbrimgsrclegendleg_082be8png_17_4.png" /> -11 à -9 °C<br />\
    <img src="styles/legend/Tempratureminimale2dcforteinversionbrimgsrclegendleg_082be8png_17_5.png" /> -9 à -7 °C<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Tempratureminimale2dcforteinversionbrimgsrclegendleg_082be8png_17.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2541673.020807, 5217947.965070, 2658021.338447, 5313608.632161]
        })
    });
var lyr_SofiaAltitudeCopernicus30m_18 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Sofia – Altitude Copernicus 30 m<br />\
    <img src="styles/legend/SofiaAltitudeCopernicus30m_18_0.png" /> 300,0000<br />\
    <img src="styles/legend/SofiaAltitudeCopernicus30m_18_1.png" /> 800,0000<br />\
    <img src="styles/legend/SofiaAltitudeCopernicus30m_18_2.png" /> 1300,0000<br />\
    <img src="styles/legend/SofiaAltitudeCopernicus30m_18_3.png" /> 1800,0000<br />\
    <img src="styles/legend/SofiaAltitudeCopernicus30m_18_4.png" /> 2300,0000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/SofiaAltitudeCopernicus30m_18.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2541673.020807, 5217947.965070, 2658021.338447, 5313608.632161]
        })
    });
var lyr_Tempratureminimale1erdcsansinversionbrimgsrclegendleg_082be8png_19 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Température minimale 1er déc. (sans inversion)<br />\
    <img src="styles/legend/Tempratureminimale1erdcsansinversionbrimgsrclegendleg_082be8png_19_0.png" /> -19 à -17 °C<br />\
    <img src="styles/legend/Tempratureminimale1erdcsansinversionbrimgsrclegendleg_082be8png_19_1.png" /> -17 à -15 °C<br />\
    <img src="styles/legend/Tempratureminimale1erdcsansinversionbrimgsrclegendleg_082be8png_19_2.png" /> -15 à -13 °C<br />\
    <img src="styles/legend/Tempratureminimale1erdcsansinversionbrimgsrclegendleg_082be8png_19_3.png" /> -13 à -11 °C<br />\
    <img src="styles/legend/Tempratureminimale1erdcsansinversionbrimgsrclegendleg_082be8png_19_4.png" /> -11 à -9 °C<br />\
    <img src="styles/legend/Tempratureminimale1erdcsansinversionbrimgsrclegendleg_082be8png_19_5.png" /> -9 à -7 °C<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Tempratureminimale1erdcsansinversionbrimgsrclegendleg_082be8png_19.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2541673.020807, 5217947.965070, 2658021.338447, 5313608.632161]
        })
    });
var format_Stationsmtoofficielles1erdc_20 = new ol.format.GeoJSON();
var features_Stationsmtoofficielles1erdc_20 = format_Stationsmtoofficielles1erdc_20.readFeatures(json_Stationsmtoofficielles1erdc_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Stationsmtoofficielles1erdc_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Stationsmtoofficielles1erdc_20.addFeatures(features_Stationsmtoofficielles1erdc_20);
var lyr_Stationsmtoofficielles1erdc_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Stationsmtoofficielles1erdc_20, 
                style: style_Stationsmtoofficielles1erdc_20,
                popuplayertitle: 'Stations météo officielles, 1er déc.',
                interactive: true,
    title: 'Stations météo officielles, 1er déc.<br />\
    <img src="styles/legend/Stationsmtoofficielles1erdc_20_0.png" /> -19 à -17 °C<br />\
    <img src="styles/legend/Stationsmtoofficielles1erdc_20_1.png" /> -17 à -15 °C<br />\
    <img src="styles/legend/Stationsmtoofficielles1erdc_20_2.png" /> -15 à -13 °C<br />\
    <img src="styles/legend/Stationsmtoofficielles1erdc_20_3.png" /> -13 à -11 °C<br />\
    <img src="styles/legend/Stationsmtoofficielles1erdc_20_4.png" /> -11 à -9 °C<br />\
    <img src="styles/legend/Stationsmtoofficielles1erdc_20_5.png" /> -9 à -7 °C<br />' });
var group_Tempraturesminimalesdelanuitmodlises = new ol.layer.Group({
                                layers: [lyr_Tempratureminimale2dcforteinversionbrimgsrclegendleg_082be8png_17,lyr_SofiaAltitudeCopernicus30m_18,lyr_Tempratureminimale1erdcsansinversionbrimgsrclegendleg_082be8png_19,lyr_Stationsmtoofficielles1erdc_20,],
                                fold: 'open',
                                title: 'Températures minimales de la nuit (modélisées)'});
var group_Pollutiondelair8hestime = new ol.layer.Group({
                                layers: [lyr_DiffrencePM10capteurscitoyens2dcmoins1erdcbrimgsrclegendleg_dd7d62png_2,lyr_PM108h2dccapteurscitoyensbrimgsrclegendleg_11ac51png_3,lyr_PM108h1erdccapteurscitoyensbrimgsrclegendleg_11ac51png_4,lyr_DiffrencePM252dcmoins1erdcbrimgsrclegendleg_dd7d62png_5,lyr_PM258h2dccapteurscitoyensbrimgsrclegendleg_be10d2png_6,lyr_PM258h1erdccapteurscitoyensbrimgsrclegendleg_be10d2png_7,lyr_BenzneC6H68h2dcbrimgsrclegendleg_26cf2epng_8,lyr_BenzneC6H68h1erdcbrimgsrclegendleg_26cf2epng_9,lyr_PM108h2dcstationsofficiellesbrimgsrclegendleg_11ac51png_10,lyr_PM108h1erdcstationsofficiellesbrimgsrclegendleg_11ac51png_11,lyr_OzoneO38h2dcbrimgsrclegendleg_8a9ff3png_12,lyr_OzoneO38h1erdcbrimgsrclegendleg_8a9ff3png_13,lyr_NO28h2dcbrimgsrclegendleg_317c92png_14,lyr_NO28h1erdcbrimgsrclegendleg_317c92png_15,],
                                fold: 'open',
                                title: 'Pollution de l’air à 8 h (estimée)'});
var group_Stations = new ol.layer.Group({
                                layers: [lyr_StationsdemesuredelairEEA_1,],
                                fold: 'open',
                                title: 'Stations'});

lyr_FonddecarteESRITopo_0.setVisible(true);lyr_StationsdemesuredelairEEA_1.setVisible(false);lyr_DiffrencePM10capteurscitoyens2dcmoins1erdcbrimgsrclegendleg_dd7d62png_2.setVisible(false);lyr_PM108h2dccapteurscitoyensbrimgsrclegendleg_11ac51png_3.setVisible(false);lyr_PM108h1erdccapteurscitoyensbrimgsrclegendleg_11ac51png_4.setVisible(false);lyr_DiffrencePM252dcmoins1erdcbrimgsrclegendleg_dd7d62png_5.setVisible(false);lyr_PM258h2dccapteurscitoyensbrimgsrclegendleg_be10d2png_6.setVisible(false);lyr_PM258h1erdccapteurscitoyensbrimgsrclegendleg_be10d2png_7.setVisible(false);lyr_BenzneC6H68h2dcbrimgsrclegendleg_26cf2epng_8.setVisible(false);lyr_BenzneC6H68h1erdcbrimgsrclegendleg_26cf2epng_9.setVisible(false);lyr_PM108h2dcstationsofficiellesbrimgsrclegendleg_11ac51png_10.setVisible(false);lyr_PM108h1erdcstationsofficiellesbrimgsrclegendleg_11ac51png_11.setVisible(false);lyr_OzoneO38h2dcbrimgsrclegendleg_8a9ff3png_12.setVisible(false);lyr_OzoneO38h1erdcbrimgsrclegendleg_8a9ff3png_13.setVisible(false);lyr_NO28h2dcbrimgsrclegendleg_317c92png_14.setVisible(false);lyr_NO28h1erdcbrimgsrclegendleg_317c92png_15.setVisible(false);lyr_Stationsmtoofficielles2dc_16.setVisible(false);lyr_Tempratureminimale2dcforteinversionbrimgsrclegendleg_082be8png_17.setVisible(false);lyr_SofiaAltitudeCopernicus30m_18.setVisible(false);lyr_Tempratureminimale1erdcsansinversionbrimgsrclegendleg_082be8png_19.setVisible(false);lyr_Stationsmtoofficielles1erdc_20.setVisible(false);
var layersList = [lyr_FonddecarteESRITopo_0,group_Stations,group_Pollutiondelair8hestime,lyr_Stationsmtoofficielles2dc_16,group_Tempraturesminimalesdelanuitmodlises];
lyr_StationsdemesuredelairEEA_1.set('fieldAliases', {'Date_locale': 'Date_locale', 'Heure_locale': 'Heure_locale', 'Code_EEA': 'Code_EEA', 'Nom_probable_a_verifier': 'Nom_probable_a_verifier', 'Longitude': 'Longitude', 'Latitude': 'Latitude', 'Altitude_MNS_m': 'Altitude_MNS_m', 'Type_station': 'Type_station', 'Zone': 'Zone', 'NO2_ugm3': 'NO2_ugm3', 'O3_ugm3': 'O3_ugm3', 'SO2_ugm3': 'SO2_ugm3', 'PM10_ugm3': 'PM10_ugm3', 'PM25_ugm3': 'PM25_ugm3', 'CO_mgm3': 'CO_mgm3', 'C6H6_ugm3': 'C6H6_ugm3', 'Remarques': 'Remarques', 'Utilise_pour_les_rasters': 'Utilise_pour_les_rasters', });
lyr_Stationsmtoofficielles2dc_16.set('fieldAliases', {'Nom': 'Nom', 'Code': 'Code', 'Reseau': 'Reseau', 'Zone': 'Zone', 'Longitude': 'Longitude', 'Latitude': 'Latitude', 'Altitude_m': 'Altitude_m', 'Tmin_01dec_C': 'Tmin_01dec_C', 'Tmin_02dec_C': 'Tmin_02dec_C', 'T8h_01dec_C': 'T8h_01dec_C', 'T8h_02dec_C': 'T8h_02dec_C', 'Tmax_01dec_C': 'Tmax_01dec_C', 'Tmax_02dec_C': 'Tmax_02dec_C', 'Remarque': 'Remarque', 'Altitude_MNS_m': 'Altitude_MNS_m', });
lyr_Stationsmtoofficielles1erdc_20.set('fieldAliases', {'Nom': 'Nom', 'Code': 'Code', 'Reseau': 'Reseau', 'Zone': 'Zone', 'Longitude': 'Longitude', 'Latitude': 'Latitude', 'Altitude_m': 'Altitude_m', 'Tmin_01dec_C': 'Tmin_01dec_C', 'Tmin_02dec_C': 'Tmin_02dec_C', 'T8h_01dec_C': 'T8h_01dec_C', 'T8h_02dec_C': 'T8h_02dec_C', 'Tmax_01dec_C': 'Tmax_01dec_C', 'Tmax_02dec_C': 'Tmax_02dec_C', 'Remarque': 'Remarque', 'Altitude_MNS_m': 'Altitude_MNS_m', });
lyr_StationsdemesuredelairEEA_1.set('fieldImages', {'Date_locale': '', 'Heure_locale': '', 'Code_EEA': '', 'Nom_probable_a_verifier': '', 'Longitude': '', 'Latitude': '', 'Altitude_MNS_m': '', 'Type_station': '', 'Zone': '', 'NO2_ugm3': '', 'O3_ugm3': '', 'SO2_ugm3': '', 'PM10_ugm3': '', 'PM25_ugm3': '', 'CO_mgm3': '', 'C6H6_ugm3': '', 'Remarques': '', 'Utilise_pour_les_rasters': '', });
lyr_Stationsmtoofficielles2dc_16.set('fieldImages', {'Nom': '', 'Code': '', 'Reseau': '', 'Zone': '', 'Longitude': '', 'Latitude': '', 'Altitude_m': '', 'Tmin_01dec_C': '', 'Tmin_02dec_C': '', 'T8h_01dec_C': '', 'T8h_02dec_C': '', 'Tmax_01dec_C': '', 'Tmax_02dec_C': '', 'Remarque': '', 'Altitude_MNS_m': '', });
lyr_Stationsmtoofficielles1erdc_20.set('fieldImages', {'Nom': '', 'Code': '', 'Reseau': '', 'Zone': '', 'Longitude': '', 'Latitude': '', 'Altitude_m': '', 'Tmin_01dec_C': '', 'Tmin_02dec_C': '', 'T8h_01dec_C': '', 'T8h_02dec_C': '', 'Tmax_01dec_C': '', 'Tmax_02dec_C': '', 'Remarque': '', 'Altitude_MNS_m': '', });
lyr_StationsdemesuredelairEEA_1.set('fieldLabels', {'Date_locale': 'no label', 'Heure_locale': 'no label', 'Code_EEA': 'no label', 'Nom_probable_a_verifier': 'no label', 'Longitude': 'no label', 'Latitude': 'no label', 'Altitude_MNS_m': 'no label', 'Type_station': 'no label', 'Zone': 'no label', 'NO2_ugm3': 'no label', 'O3_ugm3': 'no label', 'SO2_ugm3': 'no label', 'PM10_ugm3': 'no label', 'PM25_ugm3': 'no label', 'CO_mgm3': 'no label', 'C6H6_ugm3': 'no label', 'Remarques': 'no label', 'Utilise_pour_les_rasters': 'no label', });
lyr_Stationsmtoofficielles2dc_16.set('fieldLabels', {'Nom': 'no label', 'Code': 'no label', 'Reseau': 'no label', 'Zone': 'no label', 'Longitude': 'no label', 'Latitude': 'no label', 'Altitude_m': 'no label', 'Tmin_01dec_C': 'no label', 'Tmin_02dec_C': 'no label', 'T8h_01dec_C': 'no label', 'T8h_02dec_C': 'no label', 'Tmax_01dec_C': 'no label', 'Tmax_02dec_C': 'no label', 'Remarque': 'no label', 'Altitude_MNS_m': 'no label', });
lyr_Stationsmtoofficielles1erdc_20.set('fieldLabels', {'Nom': 'no label', 'Code': 'no label', 'Reseau': 'no label', 'Zone': 'no label', 'Longitude': 'no label', 'Latitude': 'no label', 'Altitude_m': 'no label', 'Tmin_01dec_C': 'no label', 'Tmin_02dec_C': 'no label', 'T8h_01dec_C': 'no label', 'T8h_02dec_C': 'no label', 'Tmax_01dec_C': 'no label', 'Tmax_02dec_C': 'no label', 'Remarque': 'no label', 'Altitude_MNS_m': 'no label', });
lyr_Stationsmtoofficielles1erdc_20.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});

// Rasters de temperature semi-transparents (le fond de carte reste lisible)
lyr_Tempratureminimale2dcforteinversionbrimgsrclegendleg_082be8png_17.setOpacity(0.6);
lyr_Tempratureminimale1erdcsansinversionbrimgsrclegendleg_082be8png_19.setOpacity(0.6);
lyr_SofiaAltitudeCopernicus30m_18.setOpacity(0.6);

// Rasters de pollution un peu transparents
lyr_DiffrencePM10capteurscitoyens2dcmoins1erdcbrimgsrclegendleg_dd7d62png_2.setOpacity(0.75);
lyr_PM108h2dccapteurscitoyensbrimgsrclegendleg_11ac51png_3.setOpacity(0.75);
lyr_PM108h1erdccapteurscitoyensbrimgsrclegendleg_11ac51png_4.setOpacity(0.75);
lyr_DiffrencePM252dcmoins1erdcbrimgsrclegendleg_dd7d62png_5.setOpacity(0.75);
lyr_PM258h2dccapteurscitoyensbrimgsrclegendleg_be10d2png_6.setOpacity(0.75);
lyr_PM258h1erdccapteurscitoyensbrimgsrclegendleg_be10d2png_7.setOpacity(0.75);
lyr_BenzneC6H68h2dcbrimgsrclegendleg_26cf2epng_8.setOpacity(0.75);
lyr_BenzneC6H68h1erdcbrimgsrclegendleg_26cf2epng_9.setOpacity(0.75);
lyr_PM108h2dcstationsofficiellesbrimgsrclegendleg_11ac51png_10.setOpacity(0.75);
lyr_PM108h1erdcstationsofficiellesbrimgsrclegendleg_11ac51png_11.setOpacity(0.75);
lyr_OzoneO38h2dcbrimgsrclegendleg_8a9ff3png_12.setOpacity(0.75);
lyr_OzoneO38h1erdcbrimgsrclegendleg_8a9ff3png_13.setOpacity(0.75);
lyr_NO28h2dcbrimgsrclegendleg_317c92png_14.setOpacity(0.75);
lyr_NO28h1erdcbrimgsrclegendleg_317c92png_15.setOpacity(0.75);


// Stations meteo du 2 dec. au-dessus des rasters de temperature
lyr_Stationsmtoofficielles2dc_16.setZIndex(1000);
