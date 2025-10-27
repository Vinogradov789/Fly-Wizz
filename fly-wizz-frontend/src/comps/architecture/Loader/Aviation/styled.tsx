import styled, {
  keyframes,
  CSSProperties,
} from "styled-components";

export const BeatStyles: CSSProperties = {
  marginTop: 4,
  marginLeft: 4
};

const loadingAnimation = keyframes`
  to {
    transform: rotate(-360deg);
  }
`;

export const Root = styled.div`
  --planeColor: #03478a;
  --size: 180px;

  margin: 0;
  display: grid;
  place-items: center;
`;

export const PlaneWrapper = styled.div`
  transform-origin: top;
  animation: ${loadingAnimation} 2s ease-in-out infinite;
  width: var(--size);
  aspect-ratio: 1;
  display: grid;
  place-items: center;
`;

export const PlaneBody = styled.div`
  position: relative;
  width: 75%;
  aspect-ratio: 7/1;
  background: var(--planeColor);

  border-bottom-left-radius: 50% 100%;
  border-top-right-radius: 25% 90%;
  border-bottom-right-radius: 20% 20%;
`;

export const PlaneTail = styled.div`
  position: absolute;
  left: calc(-0.3% + 1px);
  top: -120%;
  width: 15%;
  aspect-ratio: 1/1.25;
  background: var(--planeColor);

  transform: skewX(5deg) translateX(-5%);
  border-top-left-radius: 10%;
  border-top-right-radius: 100% 100%;

  &::after {
    content: "";
    position: absolute;
    height: 55%;
    aspect-ratio: 1;
    transform: skewX(0deg) rotate(-8deg);
    right: -60%;
    bottom: 4.5%;
    background: radial-gradient(
      circle at 100% 0%,
      transparent 70%,
      var(--planeColor) calc(70% + 0.5px)
    );
  }
`;

export const Wing = styled.div`
  position: absolute;
  left: 50%;
  width: 25%;
  aspect-ratio: 1;
  background: var(--planeColor);
`;

export const WingLeft = styled(Wing)`
  transform-origin: bottom;
  top: -190%;
  transform: skewX(45deg) translateX(-30%);
  scale: 0.8;

  border-top-left-radius: 10%;
  border-top-right-radius: 60% 100%;
`;

export const WingRight = styled(Wing)`
  transform-origin: top;
  bottom: -170%;
  transform: skewX(-45deg);

  border-bottom-left-radius: 10%;
  border-bottom-right-radius: 60% 100%;
`;

export const Message = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  color: #616a6b;
  font-size: 26px;
  font-weight: bold;
  margin-top: 30px;
  align-items: center;
  justify-content: center;
`;
