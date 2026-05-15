<template>
	<view class="shop-page">
		<view class="shop-header">
			<text class="shop-title">商城</text>
		</view>
		<view class="shop-content">
			<view class="goods-grid">
				<view class="goods-item" v-for="(item, index) in goodsList" :key="index">
					<image class="goods-image" :src="item.image" mode="aspectFill"></image>
					<text class="goods-name">{{ item.name }}</text>
					<text class="goods-price">¥{{ item.price }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import { createPlaceholder, colors } from '@/utils/placeholder'

export default {
	data() {
		return {
			goodsList: [
				{ id: 1, name: '商品1', price: '99.00', image: createPlaceholder(200, 200, colors[0]) },
				{ id: 2, name: '商品2', price: '199.00', image: createPlaceholder(200, 200, colors[1]) },
				{ id: 3, name: '商品3', price: '299.00', image: createPlaceholder(200, 200, colors[2]) },
				{ id: 4, name: '商品4', price: '399.00', image: createPlaceholder(200, 200, colors[3]) },
				{ id: 5, name: '商品5', price: '499.00', image: createPlaceholder(200, 200, colors[4]) },
				{ id: 6, name: '商品6', price: '599.00', image: createPlaceholder(200, 200, colors[5]) }
			]
		}
	}
}
</script>

<style lang="scss">
.shop-page {
	min-height: 100vh;
	background-color: #F5F5F5;
}

.shop-header {
	background-color: #2979FF;
	padding: 40rpx 30rpx;
}

.shop-title {
	font-size: 36rpx;
	color: #FFF;
	font-weight: bold;
}

.shop-content {
	padding: 20rpx;
}

.goods-grid {
	display: flex;
	flex-wrap: wrap;
	margin: -10rpx;
}

.goods-item {
	width: 33.33%;
	padding: 10rpx;
	box-sizing: border-box;
}

.goods-item view {
	background-color: #FFF;
	border-radius: 12rpx;
	padding: 20rpx;
}

.goods-image {
	width: 100%;
	height: 200rpx;
	border-radius: 8rpx;
}

.goods-name {
	display: block;
	font-size: 26rpx;
	color: #333;
	margin-top: 10rpx;
	text-align: center;
}

.goods-price {
	display: block;
	font-size: 32rpx;
	color: #FF5722;
	font-weight: bold;
	text-align: center;
	margin-top: 10rpx;
}
</style>
