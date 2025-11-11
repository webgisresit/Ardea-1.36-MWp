var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Viabilit_2 = new ol.format.GeoJSON();
var features_Viabilit_2 = format_Viabilit_2.readFeatures(json_Viabilit_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Viabilit_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Viabilit_2.addFeatures(features_Viabilit_2);
var lyr_Viabilit_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Viabilit_2, 
                style: style_Viabilit_2,
                popuplayertitle: 'Viabilità',
                interactive: true,
                title: '<img src="styles/legend/Viabilit_2.png" /> Viabilità'
            });
var format_Cavidotto_3 = new ol.format.GeoJSON();
var features_Cavidotto_3 = format_Cavidotto_3.readFeatures(json_Cavidotto_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cavidotto_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cavidotto_3.addFeatures(features_Cavidotto_3);
var lyr_Cavidotto_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cavidotto_3, 
                style: style_Cavidotto_3,
                popuplayertitle: 'Cavidotto',
                interactive: true,
                title: '<img src="styles/legend/Cavidotto_3.png" /> Cavidotto'
            });
var format_Entrate_4 = new ol.format.GeoJSON();
var features_Entrate_4 = format_Entrate_4.readFeatures(json_Entrate_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Entrate_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Entrate_4.addFeatures(features_Entrate_4);
var lyr_Entrate_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Entrate_4, 
                style: style_Entrate_4,
                popuplayertitle: 'Entrate',
                interactive: true,
                title: '<img src="styles/legend/Entrate_4.png" /> Entrate'
            });
var format_Localeutente_5 = new ol.format.GeoJSON();
var features_Localeutente_5 = format_Localeutente_5.readFeatures(json_Localeutente_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Localeutente_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Localeutente_5.addFeatures(features_Localeutente_5);
var lyr_Localeutente_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Localeutente_5, 
                style: style_Localeutente_5,
                popuplayertitle: 'Locale utente',
                interactive: true,
                title: '<img src="styles/legend/Localeutente_5.png" /> Locale utente'
            });
var format_Localetecnico_6 = new ol.format.GeoJSON();
var features_Localetecnico_6 = format_Localetecnico_6.readFeatures(json_Localetecnico_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Localetecnico_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Localetecnico_6.addFeatures(features_Localetecnico_6);
var lyr_Localetecnico_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Localetecnico_6, 
                style: style_Localetecnico_6,
                popuplayertitle: 'Locale tecnico',
                interactive: true,
                title: '<img src="styles/legend/Localetecnico_6.png" /> Locale tecnico'
            });
var format_Fasciaarboreadimitigazione_7 = new ol.format.GeoJSON();
var features_Fasciaarboreadimitigazione_7 = format_Fasciaarboreadimitigazione_7.readFeatures(json_Fasciaarboreadimitigazione_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fasciaarboreadimitigazione_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fasciaarboreadimitigazione_7.addFeatures(features_Fasciaarboreadimitigazione_7);
var lyr_Fasciaarboreadimitigazione_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fasciaarboreadimitigazione_7, 
                style: style_Fasciaarboreadimitigazione_7,
                popuplayertitle: 'Fascia arborea di mitigazione',
                interactive: true,
                title: '<img src="styles/legend/Fasciaarboreadimitigazione_7.png" /> Fascia arborea di mitigazione'
            });
var format_Modulifotovoltaicisustrutturafissa_8 = new ol.format.GeoJSON();
var features_Modulifotovoltaicisustrutturafissa_8 = format_Modulifotovoltaicisustrutturafissa_8.readFeatures(json_Modulifotovoltaicisustrutturafissa_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Modulifotovoltaicisustrutturafissa_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Modulifotovoltaicisustrutturafissa_8.addFeatures(features_Modulifotovoltaicisustrutturafissa_8);
var lyr_Modulifotovoltaicisustrutturafissa_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Modulifotovoltaicisustrutturafissa_8, 
                style: style_Modulifotovoltaicisustrutturafissa_8,
                popuplayertitle: 'Moduli fotovoltaici su struttura fissa',
                interactive: true,
                title: '<img src="styles/legend/Modulifotovoltaicisustrutturafissa_8.png" /> Moduli fotovoltaici su struttura fissa'
            });
var format_Particella3365_9 = new ol.format.GeoJSON();
var features_Particella3365_9 = format_Particella3365_9.readFeatures(json_Particella3365_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Particella3365_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Particella3365_9.addFeatures(features_Particella3365_9);
var lyr_Particella3365_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Particella3365_9, 
                style: style_Particella3365_9,
                popuplayertitle: 'Particella 3365',
                interactive: true,
                title: '<img src="styles/legend/Particella3365_9.png" /> Particella 3365'
            });
var format_Puntodiconsegna_10 = new ol.format.GeoJSON();
var features_Puntodiconsegna_10 = format_Puntodiconsegna_10.readFeatures(json_Puntodiconsegna_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Puntodiconsegna_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Puntodiconsegna_10.addFeatures(features_Puntodiconsegna_10);
var lyr_Puntodiconsegna_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Puntodiconsegna_10, 
                style: style_Puntodiconsegna_10,
                popuplayertitle: 'Punto di consegna',
                interactive: true,
                title: '<img src="styles/legend/Puntodiconsegna_10.png" /> Punto di consegna'
            });
var format_Recinzione_11 = new ol.format.GeoJSON();
var features_Recinzione_11 = format_Recinzione_11.readFeatures(json_Recinzione_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Recinzione_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Recinzione_11.addFeatures(features_Recinzione_11);
var lyr_Recinzione_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Recinzione_11, 
                style: style_Recinzione_11,
                popuplayertitle: 'Recinzione',
                interactive: true,
                title: '<img src="styles/legend/Recinzione_11.png" /> Recinzione'
            });

lyr_OSMStandard_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_Viabilit_2.setVisible(true);lyr_Cavidotto_3.setVisible(true);lyr_Entrate_4.setVisible(true);lyr_Localeutente_5.setVisible(true);lyr_Localetecnico_6.setVisible(true);lyr_Fasciaarboreadimitigazione_7.setVisible(true);lyr_Modulifotovoltaicisustrutturafissa_8.setVisible(true);lyr_Particella3365_9.setVisible(true);lyr_Puntodiconsegna_10.setVisible(true);lyr_Recinzione_11.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_GoogleSatellite_1,lyr_Viabilit_2,lyr_Cavidotto_3,lyr_Entrate_4,lyr_Localeutente_5,lyr_Localetecnico_6,lyr_Fasciaarboreadimitigazione_7,lyr_Modulifotovoltaicisustrutturafissa_8,lyr_Particella3365_9,lyr_Puntodiconsegna_10,lyr_Recinzione_11];
lyr_Viabilit_2.set('fieldAliases', {'Layer': 'Layer', });
lyr_Cavidotto_3.set('fieldAliases', {'Layer': 'Layer', });
lyr_Entrate_4.set('fieldAliases', {'Layer': 'Layer', });
lyr_Localeutente_5.set('fieldAliases', {'Layer': 'Layer', });
lyr_Localetecnico_6.set('fieldAliases', {'Layer': 'Layer', });
lyr_Fasciaarboreadimitigazione_7.set('fieldAliases', {'Layer': 'Layer', });
lyr_Modulifotovoltaicisustrutturafissa_8.set('fieldAliases', {'Layer': 'Layer', });
lyr_Particella3365_9.set('fieldAliases', {'Layer': 'Layer', });
lyr_Puntodiconsegna_10.set('fieldAliases', {'Layer': 'Layer', });
lyr_Recinzione_11.set('fieldAliases', {'Layer': 'Layer', });
lyr_Viabilit_2.set('fieldImages', {'Layer': 'TextEdit', });
lyr_Cavidotto_3.set('fieldImages', {'Layer': 'TextEdit', });
lyr_Entrate_4.set('fieldImages', {'Layer': 'TextEdit', });
lyr_Localeutente_5.set('fieldImages', {'Layer': 'TextEdit', });
lyr_Localetecnico_6.set('fieldImages', {'Layer': 'TextEdit', });
lyr_Fasciaarboreadimitigazione_7.set('fieldImages', {'Layer': 'TextEdit', });
lyr_Modulifotovoltaicisustrutturafissa_8.set('fieldImages', {'Layer': 'TextEdit', });
lyr_Particella3365_9.set('fieldImages', {'Layer': 'TextEdit', });
lyr_Puntodiconsegna_10.set('fieldImages', {'Layer': 'TextEdit', });
lyr_Recinzione_11.set('fieldImages', {'Layer': 'TextEdit', });
lyr_Viabilit_2.set('fieldLabels', {'Layer': 'no label', });
lyr_Cavidotto_3.set('fieldLabels', {'Layer': 'no label', });
lyr_Entrate_4.set('fieldLabels', {'Layer': 'no label', });
lyr_Localeutente_5.set('fieldLabels', {'Layer': 'no label', });
lyr_Localetecnico_6.set('fieldLabels', {'Layer': 'no label', });
lyr_Fasciaarboreadimitigazione_7.set('fieldLabels', {'Layer': 'no label', });
lyr_Modulifotovoltaicisustrutturafissa_8.set('fieldLabels', {'Layer': 'no label', });
lyr_Particella3365_9.set('fieldLabels', {'Layer': 'no label', });
lyr_Puntodiconsegna_10.set('fieldLabels', {'Layer': 'no label', });
lyr_Recinzione_11.set('fieldLabels', {'Layer': 'no label', });
lyr_Recinzione_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});