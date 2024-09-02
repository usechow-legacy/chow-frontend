IMAGE_NAME = usechow.com/frontend
IMAGE_TAG = local

build:
	docker build . -t "${IMAGE_NAME}:${IMAGE_TAG}"

run:
	docker run -p 3000:3000 "${IMAGE_NAME}:${IMAGE_TAG}"
