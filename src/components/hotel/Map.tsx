import {Hotel} from '@/models/hotel';
import Flex from '../shared/Flex';
import Text from '../shared/Text';
import {css} from '@emotion/react';

function Map({location}: {location: Hotel['location'];}) {
  const {
    directions,
    pointGeolocation: {x, y},
  } = location;

  return (
    <Flex direction="column" css={containerStyles}>
      <Text typography="t4" bold={true}>
        기본 정보
      </Text>
      <div css={mapWrapStyles}>
        <OpenStreetMap latitude={y} longitude={x} />
      </div>
      <Text typography="t6">{directions}</Text>
    </Flex>
  );
}

function OpenStreetMap({
  latitude,
  longitude,
}: {
  latitude: number;
  longitude: number;
}) {
  const params = new URLSearchParams({
    bbox: `${longitude - 0.01},${latitude - 0.01},${
      longitude + 0.01
    },${latitude + 0.01}`,
    layer: 'mapnik',
    marker: `${latitude},${longitude}`,
  });

  return (
    <iframe
      title="호텔 위치 지도"
      src={`https://www.openstreetmap.org/export/embed.html?${params.toString()}`}
      loading="lazy"
      css={mapFallbackStyles}
    />
  );
}

const containerStyles = css`
  margin: 8px 20px 28px;
  padding: 24px;
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 5px 10px rgba(28, 25, 23, 0.15);
  border: 1px solid rgba(218, 218, 218, 0.4); 
  gap: 14px;
`;

const mapWrapStyles = css`
  overflow: hidden;
  border-radius: 18px;
`;

const mapFallbackStyles = css`
  width: 100%;
  height: 250px;
  display: block;
  border: 0;
`;

export default Map;
