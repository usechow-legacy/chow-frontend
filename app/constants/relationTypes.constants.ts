export enum RelationTypes {
  ONE_TO_ONE = '1x1',
  ONE_TO_MANY = '1xN',
  MANY_TO_MANY = 'NxN',
}

const relationTypesConstants = [
  {
    id: 0,
    label: '1 x 1',
    value: RelationTypes.ONE_TO_ONE,
  },
  {
    id: 1,
    label: '1 x N',
    value: RelationTypes.ONE_TO_MANY,
  },
  {
    id: 2,
    label: 'N x N',
    value: RelationTypes.MANY_TO_MANY,
  },
];

export default relationTypesConstants;
