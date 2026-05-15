<template>
	<view class="category-page">
		<view class="tab-container">
			<scroll-view scroll-x="true" class="tab-scroll">
				<view class="tab-item" v-for="(item, index) in tabList" :key="index" :class="{ active: currentTab === index }" @click="switchTab(index)">
					<text class="tab-text">{{ item.name }}</text>
				</view>
			</scroll-view>
		</view>

		<view class="content-container">
			<scroll-view scroll-y="true" class="category-scroll" @scrolltolower="loadMore">
				<view class="category-grid">
					<view class="category-item" v-for="(item, index) in categoryList" :key="index" @click="goList(item.id)">
						<image class="category-image" :src="item.image" mode="aspectFill"></image>
						<text class="category-name">{{ item.name }}</text>
					</view>
				</view>

				<view class="load-more" v-if="hasMore">
					<text>加载更多...</text>
				</view>
				<view class="no-more" v-else>
					<text>没有更多了</text>
				</view>
			</scroll-view>
		</view>
	</view>
</template>

<script>
import { createPlaceholder, colors } from '@/utils/placeholder'

export default {
	data() {
		return {
			tabList: [
				{ id: 1, name: '全部' },
				{ id: 2, name: '数码电子' },
				{ id: 3, name: '服装鞋帽' },
				{ id: 4, name: '食品饮料' },
				{ id: 5, name: '家居用品' },
				{ id: 6, name: '美妆护肤' },
				{ id: 7, name: '母婴用品' },
				{ id: 8, name: '运动户外' }
			],
			currentTab: 0,
			categoryList: [],
			page: 1,
			hasMore: true
		}
	},
	onLoad() {
		this.loadCategoryData()
	},
	methods: {
		switchTab(index) {
			this.currentTab = index
			this.loadCategoryData()
		},
		loadCategoryData() {
			const mockData = []
			for (let i = 0; i < 12; i++) {
				const colorIndex = i % colors.length
				mockData.push({
					id: i + 1,
					name: `分类${i + 1}`,
					image: createPlaceholder(200, 200, colors[colorIndex])
				})
			}
			this.categoryList = mockData
			this.page = 1
			this.hasMore = true
		},
		loadMore() {
			if (!this.hasMore) return
			const mockData = []
			const startId = this.page * 12 + 1
			for (let i = 0; i < 12; i++) {
				const colorIndex = (startId + i - 1) % colors.length
				mockData.push({
					id: startId + i,
					name: `分类${startId + i}`,
					image: createPlaceholder(200, 200, colors[colorIndex])
				})
			}
			this.categoryList = [...this.categoryList, ...mockData]
			this.page++
			if (this.page > 2) {
				this.hasMore = false
			}
		},
		goList(id) {
			uni.navigateTo({
				url: `/pages/list/list?id=${id}`
			})
		}
	}
}
</script>

<style lang="scss">
.category-page {
	display: flex;
	flex-direction: column;
	height: 100vh;
	background-color: #F5F5F5;
}

.tab-container {
	background-color: #FFF;
	padding: 10rpx 0;
	border-bottom: 1px solid #E5E5E5;
}

.tab-scroll {
	white-space: nowrap;
}

.tab-item {
	display: inline-block;
	padding: 20rpx 30rpx;
}

.tab-text {
	font-size: 28rpx;
	color: #666;
}

.tab-item.active .tab-text {
	color: #2979FF;
	font-weight: bold;
	position: relative;

	&::after {
		content: '';
		position: absolute;
		bottom: -10rpx;
		left: 50%;
		transform: translateX(-50%);
		width: 40rpx;
		height: 6rpx;
		background-color: #2979FF;
		border-radius: 3rpx;
	}
}

.content-container {
	flex: 1;
	overflow: hidden;
}

.category-scroll {
	height: 100%;
	padding: 20rpx;
}

.category-grid {
	display: flex;
	flex-wrap: wrap;
	margin: -10rpx;
}

.category-item {
	width: 33.33%;
	padding: 10rpx;
	box-sizing: border-box;
}

.category-item view {
	display: flex;
	flex-direction: column;
	align-items: center;
	background-color: #FFF;
	padding: 20rpx;
	border-radius: 12rpx;
}

.category-image {
	width: 120rpx;
	height: 120rpx;
	border-radius: 8rpx;
	margin-bottom: 10rpx;
}

.category-name {
	font-size: 26rpx;
	color: #333;
	text-align: center;
}

.load-more,
.no-more {
	padding: 30rpx;
	text-align: center;
	font-size: 26rpx;
	color: #999;
}
</style>
